# LC Inmobiliaria Studio

Studio privé sur `https://lcinmobiliaria.com.mx/studio` ; `/admin` redirige vers le Studio. Le site Next.js reste dans son projet Vercel existant. Les données et photos résident dans le projet Railway dédié `lc-inmobiliaria-cms`, avec Directus 12.6.1, PostgreSQL 18 et deux volumes persistants. Les identifiants non sensibles figurent dans `deployment.json`.

## Utilisation

- **Propiedades** : création, édition, prix et devise, opération, type, localisation, caractéristiques, description avec format, amenidades, photo principale et galerie ordonnée.
- **Guardar borrador** conserve les changements privés. **Publicar propiedad** publie uniquement la langue sélectionnée. **Retirar del sitio** retire toutes les versions publiques en conservant les brouillons et photos.
- **Editor visual** : accueil, présentation, services, conseil et contact dans les sept langues du site. Cliquer sur un texte ou une image pour le modifier, vérifier l'aperçu, enregistrer un brouillon ou publier. Les images du diaporama, le portrait et les photos de présentation sont modifiables. Les gabarits et nouvelles pages restent gérés dans le code.
- **Biblioteca** : photos JPG, PNG ou WebP de 3 Mo maximum par envoi. Les fichiers sont destinés à être utilisés sur le site ; leurs URL sont publiques. Les nouveaux téléversements ne remplacent jamais un fichier existant.
- **Mi cuenta** : changement du mot de passe, au moins 14 caractères. La session dure au maximum huit heures.

Le [diaporama d'accueil](hero-visuals.md) alterne une image d'ambiance générée, clairement légendée, et deux vues réelles du catalogue : San Mateo et Echegaray. Les trois images et leurs légendes sont modifiables dans l'éditeur visuel, dans chaque langue.

Les cartes et fiches affichent des icônes pour les chambres, bains, stationnements, construction et terrain. Une valeur à zéro ou absente reste masquée. Les surfaces du terrain et de la construction sont présentées séparément. Les équipements conservent leurs libellés du Studio et reçoivent un pictogramme selon leur contenu. La galerie complète est accessible depuis la mosaïque, avec les flèches et la touche Échap.

Les textes publiés sont présents dans le HTML rendu par le serveur. La publication invalide le cache Next.js ; aucune reconstruction manuelle du site n'est nécessaire. Les listes et fiches des biens consultent uniquement la carte `published`. En l'absence de traduction d'un bien, le site affiche l'espagnol.

## Migration du 4 décembre 2026

La migration a récupéré les **7 biens publiés**, leurs versions **es/en** et **100 fichiers image uniques** depuis l'API DatoCMS accessible. Les identifiants, slugs, descriptions, adresses, prix, caractéristiques et ordre des galeries sont conservés. Les types et opérations reprennent l'inférence utilisée par l'ancien site. La devise existante était implicitement MXN ; le Studio permet désormais de la choisir explicitement.

Les médias ont été copiés dans Directus. Le site n'a plus de dépendance active à DatoCMS pour lire les biens ou servir leurs photos. Les brouillons et autres données non accessibles à la clé de livraison DatoCMS ne sont pas inclus. Aucun contenu n'a été supprimé dans DatoCMS ; ses variables historiques sont conservées pour référence.

L'export original, les images originales et le rapport de migration sont dans `~/.local/share/lc-inmobiliaria-studio/`. Le script `migrate-dato.mjs` ajoute uniquement les biens et fichiers absents ; il n'écrase pas les éditions. Ne pas relancer un seed pour recréer une fiche supprimée volontairement sans en vérifier la raison.

## Catalogue Facebook du 4 décembre 2026

La page de référence est [LC Inmobiliaria sur Facebook](https://www.facebook.com/lcinmobiliaria.mx/). Six annonces distinctes ont été relevées : Rincón de Echegaray, Cuautitlán, bodega San Pedro de los Pinos, maison en location à Aguascalientes, terrain Loma de Valle Escondido et bureau Privanza. Le visuel supplémentaire de Cuautitlán est un doublon de la même annonce.

La mise à jour comprend cinq nouvelles fiches, le bureau existant avec son identifiant et son slug conservés, et **97 photos** copiées dans Directus. Le bureau est annoncé à **3 500 000 MXN**. Les six autres anciennes fiches sont retirées de la publication et gardées en brouillon avec leurs médias. La présence d'une annonce sur la page de référence ne constitue pas une vérification indépendante de sa disponibilité.

Les versions espagnole et anglaise reprennent les caractéristiques disponibles. Les surfaces absentes ne sont pas inventées ; `landArea` distingue le terrain de la construction. Les captures, sources, export préalable et compte rendu de synchronisation restent dans `~/.local/share/lc-inmobiliaria-studio/facebook-review/`, hors de Git. Ne pas relancer un import en écrasant les éditions ultérieures du Studio.

## Jardines de San Mateo — 5 décembre 2026

À la demande du propriétaire, la maison de plain-pied de Jardines de San Mateo est à nouveau publiée en espagnol et en anglais. La fiche existante `MFzP4nhxSzKLbVvXNMh0zA` et son slug `casa-en-venta-san-mateo` sont conservés. Le prix est **7 000 000 MXN** ; les caractéristiques sont **448 m² de terrain**, **326 m² de construction**, **4 chambres**, **4 salles de bains complètes et 1 WC séparé** (`bathrooms: 4.5`), et **6 stationnements**. Les visites utilisent le numéro **55 4190 1756**.

Les **22 photos originales** de l'archive WhatsApp fournie le 5 décembre sont dans Directus et disponibles dans le Studio. Le jardin sert de photo principale et la galerie contient les 22 vues, sans doublon à l'affichage. Les autres fiches restent inchangées. Les exports avant/après, le manifeste des photos avec leurs empreintes SHA-256 et les vérifications sont conservés dans `~/.local/share/lc-inmobiliaria-studio/jardines-san-mateo-2026-12-05/`, hors de Git. Ne pas réimporter en écrasant une édition ultérieure du Studio.

## Site en sept langues — 5 décembre 2026

Le site propose l'espagnol (`/`), l'anglais (`/en`), le français (`/fr`), l'italien (`/it`), l'allemand (`/de`), le portugais (`/pt`) et le russe (`/ru`). Le même catalogue, les mêmes photos et le même Studio alimentent toutes les versions. Le menu de langues conserve la page ou le bien consulté ; il utilise les variantes publiées lorsqu'elles existent. L'éditeur visuel et les fiches du Studio permettent de choisir chacune de ces sept langues.

Les sept annonces publiées disposent de leurs titres, descriptions et équipements dans les sept langues : 35 traductions ont été ajoutées aux versions espagnoles et anglaises. Les prix, devises, surfaces, identifiants, slugs et galeries sont conservés. Les brouillons retirés du site n'ont pas été publiés. Les exports avant/après et les traductions validées sont dans `~/.local/share/lc-inmobiliaria-studio/seven-languages-2026-12-05/`, hors de Git. Ne pas réimporter en écrasant des éditions ultérieures du Studio.

Les pages et fiches rendent leur langue dans le HTML initial, avec des métadonnées et liens `hreflang` propres. Les nouvelles pages portugaises et russes reprennent l'accueil, le catalogue, les fiches, la présentation, les services, le conseil, le contact et les politiques du site existant.

## Accès et sécurité

Le site public intègre également [Olivia IA 3.6](../infrastructure/olivia/README.md), dans les sept langues. Elle consulte uniquement le catalogue publié à chaque réponse ; les changements de prix ou de caractéristiques publiés dans le Studio sont disponibles sans réimport. Son panneau anthracite et doré n'apparaît pas dans le Studio ou l'aperçu de l'éditeur.

La remise initiale est dans `~/.local/share/lc-inmobiliaria-studio/access.json`, permissions `0600`. Le propriétaire se connecte avec ce compte Directus, puis peut changer le mot de passe dans le Studio. Les variables de bootstrap Railway ne remplacent pas un mot de passe changé dans Directus. Le Studio ne propose pas de réinitialisation par email ; une récupération administrative passe par Directus.

Les jetons d'accès et de renouvellement sont chiffrés dans un cookie HttpOnly, SameSite Strict et Secure en ligne. Les écritures vérifient l'origine et les types autorisés. Les textes sont nettoyés, les signatures d'images sont vérifiées, les sauvegardes refusent une révision déjà dépassée. Les routes privées exigent la session de l'utilisateur ; aucun jeton CMS n'est envoyé au JavaScript.

Le compte technique `LC Website read` dispose uniquement de lecture sur les deux collections du site et les fichiers. Le palier Directus Core impose les champs `*` : le compte technique peut donc lire les cartes de brouillons. Le serveur demande et expose uniquement les champs publiés sur les API publiques. Son jeton reste dans les variables privées Vercel.

Variables Vercel : `STUDIO_CMS_URL`, `STUDIO_READ_TOKEN`, `STUDIO_SESSION_SECRET`. Les secrets ne doivent jamais porter le préfixe `NEXT_PUBLIC_` ni être placés dans Git. Le script de configuration Railway réutilise le fichier d'accès existant ; il n'est pas destiné à recréer un autre projet.

## Développement et livraison

La proposition éditoriale espagnole du 5 décembre pour `/quienes-somos`, `/servicios` et `/consultoria` est centralisée dans `src/content/spanishEditorial.ts`. Les champs du Studio utilisent l'espace `editorial.about`, `editorial.services` et `editorial.consulting`. Les textes des six autres langues restent dans leurs pages existantes. Cette première version est destinée à un déploiement d'aperçu : le propriétaire a demandé à valider l'espagnol avant publication. Ne pas promouvoir cette proposition sur le domaine public avant son accord.

```sh
npm ci
npm run test:studio
npm run dev -- --port 3007
# Dans un autre terminal, avec le fichier d'accès local présent :
STUDIO_ALLOW_CMS_TEST_WRITES=1 npm run test:e2e
npm run build
```

Les tests Firefox créent des fiches temporaires, vérifient brouillon/publication/retrait, les fichiers, l'éditeur et le mobile, puis suppriment leurs données. Ils utilisent par défaut `localhost:3007`. Ils écrivent dans le CMS configuré du site local : ne pas les lancer quand ce CMS alimente un site public. Le drapeau explicite est requis ; utiliser un CMS isolé après la mise en production.

La livraison se fait depuis la branche de travail : contrôles, commit limité à la tâche, push, puis `vercel deploy --prod --skip-domain`, vérification et `vercel promote` sur le projet existant. Les fichiers `.env*`, exports, captures et identifiants restent hors de Git.

## Google Tag Manager

Le conteneur public est `GTM-KLPT58B4`. Le composant `GoogleTagManager` du layout initialise `dataLayer`, `gtag('js', …)` et l'événement standard `gtm.js`, puis insère le script asynchrone une seule fois après acceptation du bandeau cookies. Les refus mémorisés ne déclenchent pas son chargement. Le Studio et les aperçus de l'éditeur n'initialisent pas ce conteneur.

Les essais Chrome couvrent acceptation immédiate, refus, visite suivante, navigation sans doublon et stockage indisponible. Le script distant est simulé pour ces tests : le domaine Google Tag Manager est inaccessible depuis l'environnement de test. L'édition et la publication des balises Analytics/Ads restent gérées dans le compte Google Tag Manager.
