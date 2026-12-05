import os
os.environ["DATABASE_URL"] = "sqlite:///:memory:"
os.environ["EMBEDDING_PROVIDER"] = "local-hash"
os.environ["LC_OLIVIA_GATEWAY_KEY"] = "lc-test-key"

import pytest
from fastapi import HTTPException
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, select
from sqlalchemy.pool import StaticPool
from app import db as database
from app import lc_api as lc
from app.models import Base, Message


@pytest.fixture
def client(monkeypatch):
    engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    Base.metadata.create_all(engine)
    monkeypatch.setattr(database, "engine", engine)
    lc.limits.clear()
    lc.busy.clear()
    with TestClient(lc.app) as client:
        yield client
    engine.dispose()


def payload(**updates):
    return {"message": "¿Cuánto cuesta Jardines de San Mateo?", "conversation_id": "a"*48, "session_id": "b"*32, "client_hash": "c"*64, "language": "es", "page_path": "/propiedades/casa-en-venta-san-mateo", "consent": True, **updates}


def post(client, **updates):
    return client.post("/chat", json=payload(**updates), headers={"Authorization": "Bearer lc-test-key"})


def catalogue(price=7000000):
    return [{"title": "Jardines de San Mateo", "slug": "casa-en-venta-san-mateo", "url": lc.SITE + "/propiedades/casa-en-venta-san-mateo", "price": price, "currency": "MXN", "construction_m2": 326, "land_m2": 448}]


def test_private_service_rejects_unconsented_or_arbitrary_requests(client):
    assert client.post("/chat", json=payload()).status_code == 401
    assert post(client, consent=False).status_code == 400
    assert post(client, tenant="other").status_code == 422
    assert post(client, history=[]).status_code == 422
    assert post(client, message="  ").status_code == 422
    assert post(client, page_path="https://other.invalid").status_code == 422
    assert client.get("/v1/documents").status_code == 404
    with database.tenant_session(lc.TENANT) as db:
        assert list(db.scalars(select(Message))) == []


def test_all_languages_use_only_lc_context_and_isolated_history(client, monkeypatch):
    histories = []
    monkeypatch.setattr(lc, "published_catalogue", lambda language: catalogue())
    def generate(routing, prompt, history, context, **kwargs):
        histories.append([(item.role, item.content) for item in history])
        assert kwargs["tenant"] == "lcinmobiliaria"
        assert all(hit.tenant_id == "lcinmobiliaria" and hit.source.startswith(lc.SITE) for hit in context)
        assert "7000000" in context[1].content
        assert "current property page" in context[2].content
        return "7,000,000 MXN. Contacta a LC para una visita.", "test-model", "test", 1
    monkeypatch.setattr(lc, "generate", generate)
    for language in ["es", "en", "fr", "it", "de", "pt", "ru"]:
        response = post(client, language=language)
        assert response.status_code == 200
        assert response.json()["clientCode"] == "lcinmobiliaria"
        assert response.json()["version"] == "3.6.0"
    assert post(client, conversation_id="d"*48).status_code == 200
    assert len(histories[1]) == 2
    assert histories[0] == histories[-1] == []


def test_catalogue_is_refreshed_and_is_not_an_old_price_snapshot(client, monkeypatch):
    price = [7000000]
    monkeypatch.setattr(lc, "published_catalogue", lambda language: catalogue(price[0]))
    seen = []
    def generate(routing, prompt, history, context, **kwargs):
        seen.append(context[1].content)
        return "LC", "test-model", "test", 1
    monkeypatch.setattr(lc, "generate", generate)
    assert post(client).status_code == 200
    price[0] = 7100000
    assert post(client).status_code == 200
    assert "7000000" in seen[0] and "7100000" in seen[1]


def test_catalogue_failure_cannot_generate_or_store_a_fabricated_reply(client, monkeypatch):
    def unavailable(language):
        raise HTTPException(503, "Catalogue unavailable")
    monkeypatch.setattr(lc, "published_catalogue", unavailable)
    monkeypatch.setattr(lc, "generate", lambda *args, **kwargs: pytest.fail("No model call with an unavailable catalogue"))
    assert post(client).status_code == 503
    assert not lc.busy
    with database.tenant_session(lc.TENANT) as db:
        assert list(db.scalars(select(Message))) == []


def test_limits(client, monkeypatch):
    monkeypatch.setattr(lc, "published_catalogue", lambda language: catalogue())
    monkeypatch.setattr(lc, "generate", lambda *args, **kwargs: ("LC", "test-model", "test", 1))
    for _ in range(8):
        assert post(client).status_code == 200
    assert post(client).status_code == 429


def test_public_catalogue_contract_filters_out_internal_data(monkeypatch):
    requested = []
    class Response:
        content = b"[]"
        def raise_for_status(self): pass
        def json(self):
            return [{"Title": "Casa", "Slug": "casa", "Price": 7000000, "Currency": ["MXN"], "Descripcion": "<p>Jardín</p>", "draft": "PRIVATE", "Construccion_area": 326, "Land_area": 448}]
    def get(url, **kwargs):
        requested.append((url, kwargs))
        return Response()
    monkeypatch.setattr(lc.httpx, "get", get)
    rows = lc.published_catalogue("ru")
    assert requested[0][0] == lc.SITE + "/api/directus/properties"
    assert requested[0][1]["params"]["locale"] == "ru"
    assert rows[0]["url"] == lc.SITE + "/ru/properties/casa"
    assert rows[0]["construction_m2"] == 326 and rows[0]["land_m2"] == 448
    assert "draft" not in rows[0] and "PRIVATE" not in str(rows)
