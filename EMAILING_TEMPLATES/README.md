# Templates emailing B2B — UbePro, Paritel et STILL

Quatre emails HTML autonomes, construits en tables avec styles inline et adaptation mobile. Les visuels restent facultatifs au rendu : titres, offre, arguments et CTA sont du texte HTML. Les boutons prévoient une variante VML pour Outlook desktop.

| Template | Objet proposé | Préheader |
|---|---|---|
| 01 — Sécurité commerces | Protégez votre activité, même après la fermeture | Alarme anti-intrusion et télésurveillance — une approche adaptée à votre entreprise. |
| 02 — Sécurité industrie | Vos installations méritent une vigilance adaptée | Alarme anti-intrusion et télésurveillance — une approche adaptée à votre entreprise. |
| 03 — Paritel Fibre | La fibre, avec une protection pensée pour l’entreprise | Fibre Cybersécurisée — une approche adaptée à votre entreprise. |
| 04 — STILL manutention | La bonne solution pour chaque mouvement | Disponibles à l’achat et à la location — une approche adaptée à votre entreprise. |

## Variables à configurer
- `{{NOM}}`, `{{ENTREPRISE}}`, `{{EMAIL}}`, `{{TELEPHONE}}` : balises de personnalisation selon la plateforme. La personnalisation par prénom a été retirée.
Les images HTML utilisent maintenant des URLs HTTPS absolues vers les médias officiels publiés par UbePro, Paritel, STILL et Wikimedia Commons pour le logo STILL. Elles ne dépendent plus d’un placeholder de base URL. Les assets locaux restent dans les dossiers `assets/` comme copie de travail; les liens distants devront être contrôlés avant campagne, car leur disponibilité dépend des hébergeurs des marques.
- `{{ADRESSE_EXPEDITEUR}}`, `{{EMAIL_CONTACT}}` : adresse postale et contact réels de l’expéditeur.
- `{{LIEN_DESINSCRIPTION}}` : URL générée par l’outil de routage, conformément à ses exigences; ne pas envoyer le placeholder.
- Chaque campagne affiche désormais un lien « visualisez la version en ligne » centré en tête, vers le chemin de kit fourni. La répétition de ce lien dans le pied de page a été retirée. Logos et photos sont tous cliquables et renvoient vers la landing page trackée de la campagne.

## Personnalisation et intégration
1. Importer chaque fichier `index.html` comme HTML personnalisé dans l’outil d’emailing.
2. Les images sont appelées en HTTPS depuis les ressources officielles référencées dans chaque template. Les assets locaux constituent des copies de travail; si vous préférez un hébergement contrôlé, téléversez-les sur votre CDN HTTPS et remplacez chaque `src` par son URL publique vérifiée. Le logo Paritel est un mot-symbole texte typographique.
3. Remplacer les variables par la syntaxe native de l’outil. Configurer l’expéditeur, les coordonnées, les liens de campagne et la désinscription.
4. Vérifier destination et suivi du CTA; confirmer toute condition d’offre et l’éligibilité Paritel avant diffusion.
5. Contrôler les variantes texte brut, les liens, l’expéditeur et les en-têtes de désinscription dans la plateforme.

## Recommandations de test
Tester le HTML importé dans Gmail web/mobile, Outlook Windows/web, Apple Mail et Yahoo; vérifier images désactivées, mode sombre, lecture mobile, rendu VML du CTA et substitution de chaque variable. Un aperçu navigateur ne simule pas ces clients. Les images et la balance texte/image ne garantissent pas la délivrabilité : SPF, DKIM, DMARC, réputation, consentement/base légale et qualité de liste restent à contrôler.

## Sources et provenance des visuels
- Sécurité et identité UbePro : le logo est chargé depuis `https://www.ubepro.fr/securite-telesurveillance/img/Ubepro-rouge.png`. Les photos sont aussi reliées aux médias de la page officielle Sécurité/Télésurveillance. Des copies de travail locales sont conservées dans `assets/`.
- STILL : le logo utilise la miniature PNG Wikimedia Commons du logo STILL et les trois produits sont liés à leurs images de pages produits officielles sur `data.still.de`. Les sources sont indiquées dans les attributs `src` des images; des copies du dépôt restent sous `assets/`.
- Paritel : argumentaire et photo directement référencés depuis la page officielle https://www.paritel.fr/internet/fibre-optique/fibre-cybersecurisee. Le logo Paritel est un mot-symbole texte typographique, pas un fichier officiel téléchargé.
- Les images distantes sont désormais des URLs absolues HTTPS; une vérification automatisée a confirmé cette forme mais pas la disponibilité réseau des serveurs médias. Contrôler chaque URL dans les boîtes email cibles avant diffusion. Respecter les droits d’usage de chaque ressource.

Voir les README de chaque dossier pour l’objet, le préheader et les instructions locales. La grille d’évaluation heuristique et les corrections sont consignées dans [`QUALITY_REVIEW.md`](QUALITY_REVIEW.md).

Pour les emails UbePro, le logo rouge et la palette `#022433` / `#dc0f1a` ont été repris des références locales de la page Sécurité/Télésurveillance indiquée. Les campagnes Paritel et STILL gardent des palettes distinctes.