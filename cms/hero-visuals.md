# Diaporama d'accueil — 5 décembre 2026

Le diaporama alterne une image d'ambiance avec deux photos du catalogue publié. Les trois images et leurs légendes restent modifiables dans l'éditeur visuel du Studio, dans les sept langues. Les clés sont `home.hero.image-1` à `home.hero.image-3` et `home.hero.caption-1` à `home.hero.caption-3`. En remplaçant une image, adapter aussi sa légende, notamment la mention IA.

| Ordre | Source par défaut | Légende |
| --- | --- | --- |
| 1 | `public/slider/hero-jardin-v2.webp` | Image d'ambiance créée avec l'IA, traduite dans chaque langue |
| 2 | `/api/studio-media/80c740e7-8d3c-4415-b17c-0b65d251dc1c` | Jardines de San Mateo · Naucalpan |
| 3 | `/api/studio-media/a5cb7c2c-af8e-41a0-a49c-d879b9d63766` | Rincón de Echegaray · Naucalpan |

Les deux photos du catalogue sont utilisées telles qu'elles ont été fournies ; le cadrage est effectué par `object-fit: cover`. Elles ne reçoivent pas de transformation générative. Les annonces, prix, photos principales et galeries du catalogue restent gérés séparément dans le Studio. Les autres secteurs ont été examinés pour la sélection : Miguel Hidalgo, Valle Escondido, Aguascalientes, CDMX et Cuautitlán.

L'image d'ambiance représente une maison fictive avec jardin et ne reçoit ni prix, ni adresse, ni lien vers une annonce. Elle est identifiée comme une illustration générée. Le fichier WebP de 1672 × 941 pixels est issu de l'outil intégré **imagegen**, puis encodé pour le web. L'original PNG et les planches de sélection restent dans le répertoire de travail privé local ; les anciennes images `/slider/1.png`, `2.png` et `3.png` sont conservées.

Les commandes précédent/suivant, sélection directe et pause sont accessibles au clavier et traduites. Le défilement automatique est désactivé par défaut si le visiteur demande une réduction des animations. Le premier visuel est prioritaire ; les suivants utilisent le chargement différé de Next Image. Le dégradé conserve la lisibilité du titre et de la recherche en laissant les photos plus visibles.

## Prompt de génération

Outil : `image_gen.imagegen` intégré ; génération originale, sans image de référence ni fond transparent.

```text
Use case: ads-marketing. Asset type: premium real estate agency homepage hero photograph, ultra-wide landscape 16:9, at least 1920px wide. Create a single elegant photorealistic editorial architectural photograph for LC Inmobiliaria's Mexico website. This is an atmospheric illustration, not an advertised property. Subject: a tasteful spacious single-storey contemporary Mexican family home with warm ivory plaster, subtle natural volcanic stone details, honest matte materials, a beautiful mature garden with green lawn, jacaranda and leafy trees, understated native plants. Architecture and garden feel plausible in a leafy established residential neighbourhood around Naucalpan, Mexico. Bright soft late-afternoon natural light with warm highlights, realistic rich green foliage, crisp professional architecture photography, vertical lines straight, camera at eye level from the garden. Wide inviting composition with house and garden visible, uncluttered centre/upper middle suitable for a white headline overlaid later. No people, no cars, no pool, no water, no mirror surfaces, no glare, no extreme reflections, no shiny floors, no giant glass-box mansion, no artificial oversaturated luxury, no skyline or fabricated identifiable landmark, no text, logos, captions or watermark. The goal is serene, welcoming, beautiful and credible real estate editorial photography.
```

L'outil a produit 1672 × 941 pixels ; l'image n'a pas été agrandie artificiellement pour atteindre la largeur indicative du prompt.
