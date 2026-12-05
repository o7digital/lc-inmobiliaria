# Olivia IA 3.6 — LC Inmobiliaria

Le panneau public reprend les finitions anthracite et dorées et l'animation flottante du design Olivia commun. Ses textes suivent les sept langues du site ; le moteur répond dans la langue du message. Le Studio et les aperçus de l'éditeur n'affichent pas le panneau.

## Fonctionnement

Le navigateur appelle uniquement `/api/olivia/status`, `/session` et `/chat` sur le site. Le serveur Next.js signe un cookie HttpOnly valable une heure et une identité de widget. La clé privée `OLIVIA_GATEWAY_KEY`, chiffrée dans Vercel Production et Preview, authentifie le serveur auprès du service LC ; elle n'est jamais transmise au navigateur. Les requêtes de chat exigent la même origine et le consentement explicite du visiteur. Aucun cookie de chat n'est créé à la simple ouverture du panneau.

Le service utilise le véritable moteur Olivia 3.6 déjà installé, identifié dans `upstream.json`, avec une base PostgreSQL et un espace LC séparés. Le compte du fournisseur de modèle existant est réutilisé côté serveur. Aucun historique ni base documentaire d'un autre client n'est consulté. L'image enlève la base documentaire du client d'origine avant d'ajouter `knowledge/`.

Chaque réponse récupère le catalogue **publié** depuis `https://lcinmobiliaria.com.mx/api/directus/properties?locale=…`. Les prix, caractéristiques et liens proviennent de cette réponse ; aucune synchronisation manuelle n'est nécessaire après publication dans le Studio. La page du bien courant est indiquée au moteur. Si le catalogue est indisponible, la requête échoue et le panneau conserve la question pour réessayer. Les brouillons et identifiants CMS ne sont pas fournis au modèle.

Les conversations consenties restent dans la base LC. Le contexte utilise les douze derniers messages de cette seule conversation. La passerelle impose des identifiants de conversation signés, une limite de corps de 16 Ko et des champs autorisés. Le service limite les demandes par session, adresse et globalement, avec au plus trois générations simultanées. Olivia propose le numéro ou le lien WhatsApp officiel ; elle ne réserve pas de visite et n'envoie aucun message, email ou donnée à un CRM.

## Service installé

- Hôte SSH : `o7-vps` ; répertoire : `/opt/o7/apps/lc-inmobiliaria-olivia36`.
- Conteneurs dédiés : `lc-inmobiliaria-olivia36` et `lc-inmobiliaria-olivia36-db`.
- Écoute locale : `127.0.0.1:8141` ; santé publique : `https://olivia.o7digitalgroup.com/lc-inmobiliaria/health`.
- Routage : préfixe `/lc-inmobiliaria/` dans `olivia-private-chat.conf`. Les autres préfixes sont conservés.
- Réseaux dédiés : `10.254.81.0/28` et `10.254.81.16/28`, vérifiés libres lors de l'installation. Une nouvelle installation ailleurs doit vérifier les chevauchements avant de reprendre ces sous-réseaux.
- Secrets : `.env` et `.env.db`, créés par `sudo python3 provision.py`, permissions `0600`, jamais dans Git. Ce script conserve les secrets existants et refuse un provisionnement partiel.

Pour une mise à jour, copier seulement les fichiers source nécessaires, puis exécuter depuis ce répertoire sur le serveur :

```sh
sudo docker image inspect cusi-olivia36:local --format '{{.Id}}'
# Comparer avec verifiedImageId dans upstream.json avant de reconstruire.
sudo docker compose build api
sudo docker compose run --rm --no-deps --entrypoint python api -m pytest -q /app/lc_tests
sudo docker compose up -d --wait --wait-timeout 120
```

Les tests Python substituent le modèle et les données. Les six tests ont également été exécutés dans un conteneur sans réseau ni secrets. `install-proxy.py` sert à la première installation du préfixe ; il valide la santé locale et la configuration Nginx avant un rechargement gracieux, avec restauration automatique en cas d'échec. Sa sauvegarde est sous `/opt/o7/backups/lc-inmobiliaria-olivia36/`.

Ne pas restaurer aveuglément une ancienne configuration Nginx qui pourrait effacer des préfixes ajoutés depuis. Pour retirer Olivia, retirer son composant du layout et redéployer le site, puis arrêter uniquement ce projet Compose avec `sudo docker compose stop`. Conserver le volume de conversations et les secrets pour permettre une reprise. Aucun changement global à Docker ni arrêt des autres services n'est nécessaire.

## Vérifications du site

```sh
npm run test:olivia
npm run build
npm run start -- --port 3007
# Dans un autre terminal :
npm run test:e2e:olivia
# Vérification avec sept appels réels au fournisseur :
OLIVIA_TEST_LIVE=1 npm run test:e2e:olivia
```

Les essais Firefox couvrent les sept langues, l'absence du panneau dans le Studio, le consentement, les erreurs et reprises, l'expiration de session, le rendu sûr des réponses et les dimensions mobiles. Le contrôle réel vérifie le moteur 3.6 et les caractéristiques publiées de San Mateo dans les sept langues. Il ne modifie pas le CMS et n'envoie aucun message humain. Les captures et réponses de vérification restent hors de Git, dans le répertoire privé local de remise.
