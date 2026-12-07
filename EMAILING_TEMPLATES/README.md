# Templates emailing B2B — UbePro, Paritel et STILL

Quatre emails HTML autonomes, construits en tables avec styles inline et adaptation mobile. Les visuels restent facultatifs au rendu : titres, offre, arguments et CTA sont du texte HTML. Les boutons prévoient une variante VML pour Outlook desktop.

| Template | Objet proposé | Préheader |
|---|---|---|
| 01 — Sécurité commerces | Protégez votre activité, même après la fermeture | Alarme anti-intrusion et télésurveillance — une approche adaptée à votre entreprise. |
| 02 — Sécurité industrie | Vos installations méritent une vigilance adaptée | Alarme anti-intrusion et télésurveillance — une approche adaptée à votre entreprise. |
| 03 — Paritel Fibre | La fibre, avec une protection pensée pour l’entreprise | Fibre Cybersécurisée — une approche adaptée à votre entreprise. |
| 04 — STILL manutention | La bonne solution pour chaque mouvement | Disponibles à l’achat et à la location — une approche adaptée à votre entreprise. |

## Variables à configurer
- `{{PRENOM}}`, `{{NOM}}`, `{{ENTREPRISE}}`, `{{EMAIL}}`, `{{TELEPHONE}}` : balises de personnalisation selon la plateforme.
- `{{ASSET_BASE_URL}}` : remplacer par le domaine HTTPS public où sont hébergés les fichiers de chaque dossier `assets/`. **Le remplacer dans chaque `index.html` par l’URL publique correspondante avant envoi** (par exemple un domaine CDN/serveur réellement contrôlé). Les images locales incluses facilitent l’hébergement; le placeholder ne constitue pas une URL utilisable.
- `{{ADRESSE_EXPEDITEUR}}`, `{{EMAIL_CONTACT}}` : adresse postale et contact réels de l’expéditeur.
- `{{LIEN_DESINSCRIPTION}}` : URL générée par l’outil de routage, conformément à ses exigences; ne pas envoyer le placeholder.
- `{{LIEN_VIE_EN_LIGNE}}` : URL de la version navigateur générée par la plateforme.

## Personnalisation et intégration
1. Importer chaque fichier `index.html` comme HTML personnalisé dans l’outil d’emailing.
2. Héberger le contenu du dossier `assets/` sur HTTPS, remplacer les références `https://{{ASSET_BASE_URL}}/` par l’URL réelle du dossier. Le logo Paritel est un mot-symbole texte typographique, pas un fichier officiel téléchargé.
3. Remplacer les variables par la syntaxe native de l’outil. Configurer l’expéditeur, les coordonnées, les liens de campagne et la désinscription.
4. Vérifier destination et suivi du CTA; confirmer toute condition d’offre et l’éligibilité Paritel avant diffusion.
5. Contrôler les variantes texte brut, les liens, l’expéditeur et les en-têtes de désinscription dans la plateforme.

## Recommandations de test
Tester le HTML importé dans Gmail web/mobile, Outlook Windows/web, Apple Mail et Yahoo; vérifier images désactivées, mode sombre, lecture mobile, rendu VML du CTA et substitution de chaque variable. Un aperçu navigateur ne simule pas ces clients. Les images et la balance texte/image ne garantissent pas la délivrabilité : SPF, DKIM, DMARC, réputation, consentement/base légale et qualité de liste restent à contrôler.

## Sources et provenance des visuels
- Sécurité et identité UbePro : ressources graphiques déjà présentes dans ce dépôt (`devis-securite/img`, `comparer-caisse-enregistreuse-commerce-2025/img`). La photo industrielle et la photo de commerce sont des assets locaux déjà présents dans le dépôt. Vérifier les droits/licences pour votre usage et publier ces fichiers sur un hébergement HTTPS contrôlé avant campagne.
- STILL : logo SVG et photos des trois matériels copiés depuis `template-mailjet/still/img/` (ressources incluses dans l’ancien template du dépôt). Nouvelle composition, différente de sa structure en hero et rangée de trois cartes de l’ancien email.
- Paritel : arguments issus de la page officielle https://www.paritel.fr/internet/fibre-optique/fibre-cybersecurisee (accès fibre, sécurité réseau/terminaux et secours 4G sous conditions). Le dossier d’assets contient une photo de travail d’équipe provenant du dépôt; aucun logo image officiel n’est inclus, le nom est présenté en texte.

Voir les README de chaque dossier pour l’objet, le préheader et les instructions locales. La grille d’évaluation heuristique et les corrections sont consignées dans [`QUALITY_REVIEW.md`](QUALITY_REVIEW.md).

Pour les emails UbePro, le logo rouge et la palette `#022433` / `#dc0f1a` ont été repris des références locales de la page Sécurité/Télésurveillance indiquée. Les campagnes Paritel et STILL gardent des palettes distinctes.