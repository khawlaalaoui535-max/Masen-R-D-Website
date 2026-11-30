# Masen R&D — Plateforme web de présentation

## Présentation du projet

Ce projet est un **site web de présentation des activités de Recherche & Développement (R&D) de MASEN**, réalisé dans le cadre d'un **stage de 1ère année d'École Supérieure de Technologie (EST)** au sein du site **MASEN d'Ouarzazate**.

L'objectif était de concevoir une plateforme claire et accessible qui valorise les missions de la direction R&D : technologies solaires, instruments de mesure, bancs d'essais, ressources météo et solaires, publications & brevets, gouvernance, infrastructures et partenariats.

## Contexte

| | |
|---|---|
| **Lieu** | MASEN Ouarzazate — Maroc |
| **Cadre** | Stage de 1ère année EST |
| **Auteur** | Khawla Abdellaoui Alaoui |

## Ce que contient le site

- **Pages de présentation** : groupe Masen, gouvernance, missions, infrastructures, plateforme R&D, innovation, projets majeurs, contact…
- **Contenu multilingue** : français, arabe, anglais et espagnol (`translations.json`)
- **Recherche interne** des pages du site via l'API `/api/search`
- **Formulaire de contact** enregistré dans MySQL via l'API `/api/contact`
- **Interface responsive** (CSS adapté aux différents écrans)

## Technologies utilisées

HTML5 · CSS3 · JavaScript · Node.js · Express.js · MySQL (`mysql2`)

## Lancer le projet

```bash
npm install
npm start
```

Puis ouvrir http://localhost:3000

## Base de données

Le serveur utilise MySQL (`masen_db`). Pour des raisons de sécurité, le mot de passe n'est pas écrit dans le code : la variable d'environnement `DB_PASSWORD` doit être définie avant de lancer le serveur.

```powershell
$env:DB_PASSWORD="votre_mot_de_passe_mysql"
npm start
```

Voir `.env.example`. La base contient la table `contact_messages` (nom, telephone, email, sujet, message).

## Structure du dépôt

- `*.html` — pages du site
- `style.css`, `script.js`, `translations.json` — styles, interactions et traductions
- `server.js` — serveur Express + API `/api/search` et `/api/contact`
- `Screenshots/` et images — ressources visuelles
