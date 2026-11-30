# Site MASEN R&D

Site web statique (HTML/CSS/JS) pour la présentation des activités de recherche & développement de MASEN, avec un petit serveur Express pour l'API de recherche et le formulaire de contact.

## Lancer le projet

```bash
npm install
npm start
```

Puis ouvrir http://localhost:3000

## Base de données

Le serveur utilise MySQL (`masen_db`). La clé `DB_PASSWORD` doit être définie dans l'environnement avant de lancer le serveur :

```powershell
$env:DB_PASSWORD="votre_mot_de_passe_mysql"
npm start
```

Voir `.env.example`. La base contient la table `contact_messages` (nom, telephone, email, sujet, message).

## Structure

- `*.html` — pages du site (français / arabe / anglais / espagnol)
- `style.css`, `script.js`, `translations.json` — styles, interactions et traductions
- `server.js` — serveur Express + API `/api/search` et `/api/contact`
- `images`, `Screenshots` — ressources visuelles
