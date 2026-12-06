# Référencement et images — 5 décembre 2026

Le site reste sur Next.js, conformément au choix de commencer par l'optimisation du site existant. LC Studio et Directus sur Railway restent les sources des contenus. Cette livraison n'installe pas Astro.

## Pages et contenu public

- Le catalogue principal est `/propiedades`. Les fiches sont `/propiedades/<slug>` en espagnol, et `/<langue>/properties/<slug>` dans les autres langues.
- Le catalogue et les fiches lisent exclusivement `published` côté serveur. Les titres, descriptions, caractéristiques, images et liens figurent dans le HTML initial. Les brouillons ne sont jamais utilisés pour ce rendu.
- Les anciennes adresses `/listing_05`, `/listing_06_directus`, `/listing_details_05?id=…`, `/property-directus/<id>` et les anciennes fiches traduites renvoient une redirection permanente 308.
- Les biens inconnus ou retirés et les adresses inexistantes renvoient 404. Les pages du modèle, démonstrations, tableau de bord et Studio reçoivent une directive HTTP `noindex, nofollow`.
- Le sitemap inclut les pages publiques, les seuls biens publiés, leurs langues réellement renseignées et leurs images. Les pages traduites sans traduction du bien déclarent la version publiée de référence comme canonique.

Les titres et descriptions des pages sont dans `src/lib/seo/metadata.ts`. Les fiches génèrent leurs métadonnées et données structurées depuis leurs champs du Studio. Le JSON-LD utilise `RealEstateAgent`, `RealEstateListing` et `BreadcrumbList` ; aucune note, disponibilité indépendante, date de publication ou adresse de l'agence n'est inventée. Les surfaces du terrain et de la construction restent distinctes. Les descriptions sont nettoyées et les caractères pouvant fermer une balise script sont échappés.

Les changements apportés dans le Studio sont lus à la requête suivante. Les modifications de texte du site continuent d'invalider le cache existant. Un changement volontaire du slug d'une fiche déjà publiée demande une redirection de l'ancienne adresse : conserver les slugs publiés lorsque le titre seul change.

## Langues

Les sept langues sont définies dans `src/types/siteLocale.ts` : es, en, fr, it, de, pt et ru. Les chemins publics et les alternances sont centralisés dans `src/lib/seo/routes.ts`. Le middleware transmet la langue de la requête au layout racine ; les documents HTML et l'en-tête `Content-Language` utilisent la même langue dès la réponse du serveur. Le menu conserve le contexte de navigation et privilégie les variantes `hreflang` d'une fiche. Les prix restent dans leur devise d'origine et seuls les formats d'affichage changent.

Le pied de page présente trois lignes de recherches locales dans chaque langue, sous le copyright, suivant la disposition du site Jean Louis David. San Mateo et Naucalpan sont prioritaires, suivis des autres secteurs des annonces et des services. Les textes visibles dans le HTML initial sont centralisés dans `src/lib/seo/footerKeywords.ts` et modifiables dans le Studio via `footer.keywords.local`, `footer.keywords.regions` et `footer.keywords.services`. Ils ne créent pas de pages locales supplémentaires.

Les propositions de contenu espagnol enrichi pour Quiénes somos, Servicios et Consultoría restent dans un aperçu séparé, en attente de validation du propriétaire. Cette livraison du pied de page ne les publie pas.

## WebP et chargement

Les photos du catalogue, de la galerie, du diaporama et du portrait utilisent l'optimiseur Next.js : encodage WebP pour les navigateurs compatibles, variantes de largeur et cache. Les originaux du CMS sont conservés. Les miniatures ne téléchargent plus systématiquement la photo d'origine entière. La première image du diaporama est prioritaire.

Les icônes restent en SVG. Le logo officiel possède une version WebP et une image de partage dédiée. Les fontes locales utilisent `font-display: swap`. L'éditeur visuel conserve l'adresse originale du média dans `data-cms-src`, pour qu'un aperçu ne publie pas une adresse temporaire de l'optimiseur.

`robots.txt` autorise les photos publiques sous `/api/studio-media/` et l'optimiseur, tout en bloquant les API privées et l'administration.

Le contrôle en production du 5 décembre confirme des réponses `200 image/webp` pour le diaporama, des cartes du catalogue, la galerie San Mateo, le portrait et le logo. Le sitemap répond 200 et contient 105 URL avec alternances linguistiques et images. Les résultats détaillés sont conservés dans `~/.local/share/lc-inmobiliaria-studio/footer-keywords-2026-12-05/`.

## Contrôles

```sh
npm run test:studio
npm run test:seo
npm run build
```

Les contrôles de navigateur sont en lecture seule : HTML sans JavaScript, métadonnées, sitemap et images, redirections, codes 404, WebP, affichage mobile, galerie et aperçu des images dans le Studio. Les captures, état préalable et mesures détaillées restent hors de Git dans `~/.local/share/lc-inmobiliaria-studio/seo-2026-12-05/`.

Le connecteur GSC Wizard a refusé la lecture, faute d'abonnement actif. Aucun chiffre de clics, de position, d'indexation Google ou de Core Web Vitals terrain n'a donc été mesuré avec ce connecteur. Les vérifications portent sur les réponses réelles du site ; elles ne prédisent pas un classement dans Google.

Références : [rendu JavaScript et SEO, Google](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [SEO des images, Google](https://developers.google.com/search/docs/appearance/google-images), [optimisation d'images, Next.js 15](https://nextjs.org/docs/15/app/api-reference/components/image), [RealEstateListing, Schema.org](https://schema.org/RealEstateListing).
