# Revue qualité des templates

Revue heuristique du HTML livré après les corrections graphiques et de personnalisation. Les notes décrivent le code et le contenu, **pas un rendu certifié** dans les boîtes de réception. Le contrôle visuel Gmail/Outlook/Apple Mail et le contrôle des images hébergées restent à exécuter après configuration des assets.

| Email | Design & professionnalisme | Copywriting | Lisibilité | Responsive | Compatibilité email |
|---|---:|---:|---:|---:|---:|
| UbePro — commerces | 8 | 8 | 9 | 8 | 8 |
| UbePro — industrie | 8 | 8 | 9 | 8 | 8 |
| Paritel — Fibre Cybersécurisée | 8 | 8 | 9 | 8 | 8 |
| STILL — manutention | 8 | 8 | 9 | 8 | 8 |

## Éléments de conception
- Les deux emails UbePro partagent la palette de la page Sécurité/Télésurveillance du site (`#022433`, `#dc0f1a`) et le logo UbePro rouge déjà présent dans le dépôt. Les photos et les angles éditoriaux diffèrent : accueil/fermeture d’un établissement d’un côté, circulation et installations logistiques de l’autre.
- Paritel emploie une palette bleu nuit et turquoise, une marque typographique et une présentation orientée connectivité/cybersécurité. L’argumentaire reste conditionnel sur l’éligibilité et le secours 4G.
- STILL emploie une palette anthracite/jaune et une rangée de trois équipements identifiés; son architecture se distingue des cartes d’offre Paritel et des emails UbePro.

## Corrections apportées pendant la revue
- Alignement de la palette et du logo UbePro sur le site demandé, à partir des références CSS et du logo local de `securite-telesurveillance`.
- Retrait d’un asset commerce erroné, remplacement par une photo d’intérieur de café déjà présente dans le dépôt.
- Correction des variables de prénom mal accoladées et ajout des dimensions explicites des logos.
- Vérification automatisée des quatre documents : analyse HTML, balises de tableau ouvrantes/fermantes équilibrées, textes ALT, dimensions d’images, URLs d’assets HTTPS configurables, media query mobile, variables de désinscription, absence de script et présence des trois matériels STILL.

## Réserves empêchant une certification du rendu
Les chemins `https://{{ASSET_BASE_URL}}/...` sont des placeholders à remplacer; aucun accès public aux images n’est garanti tant que l’équipe n’a pas hébergé les assets. Aucun screenshot ou test en boîte réelle n’a été fait. Tester les clients cibles après substitution des variables et vérifier les droits des images avant campagne. Les notes de compatibilité représentent les techniques utilisées (tables, styles inline, polices système, CTA VML), pas une assertion de réussite de rendu client par client.
