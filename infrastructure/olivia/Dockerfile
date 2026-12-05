ARG OLIVIA_BASE_IMAGE=cusi-olivia36:local
FROM ${OLIVIA_BASE_IMAGE}
WORKDIR /app
RUN rm -rf /app/knowledge /app/cusi_tests /app/app/cusi_api.py
COPY lc_api.py app/lc_api.py
COPY knowledge/ knowledge/
COPY tests/ lc_tests/
ENV CHAT_SYSTEM_INSTRUCTIONS_FILE=/app/knowledge/system.md PYTHONDONTWRITEBYTECODE=1
EXPOSE 8093
CMD ["uvicorn", "app.lc_api:app", "--host", "0.0.0.0", "--port", "8093", "--workers", "1", "--no-access-log"]
