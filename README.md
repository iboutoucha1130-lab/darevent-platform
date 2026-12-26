# DarEvent — Plateforme d'annuaire événementiel au Maroc

![Laravel](https://img.shields.io/badge/Laravel-13-FF2D20?style=flat-square&logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=1A1D24)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.4-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?style=flat-square&logo=leaflet&logoColor=white)

**DarEvent** (`darevent-platform`) est une plateforme web full-stack d'annuaire et de mise en relation événementielle au Maroc. Elle permet aux entreprises, institutions et particuliers d'organiser leurs **séminaires, conférences, galas, événements corporate et réceptions privées** en comparant des **salles de réception**, des **traiteurs** et des **packs événementiels**, et en gérant l'intégralité du cycle de demande de devis en ligne.

---

## Fonctionnalités principales

### Espace public & annuaire
- **Page d'accueil orientée annuaire** avec moteur de recherche rapide (ville, capacité), présentation du parcours en 3 étapes, packs événementiels phares et sélection de salles populaires.
- **Catalogue des salles de réception** avec filtres combinables (ville, capacité minimale, budget maximal), pagination et bascule segmentée **Vue Liste / Vue Carte interactive** (OpenStreetMap & Leaflet).
- **Catalogue des traiteurs** filtrable par ville, type de cuisine et budget par personne.
- **Fiches prestataires complètes** : galerie photo haute définition avec visionneuse plein écran (lightbox), tarifs détaillés, équipements inclus, avis clients notés, calendrier de disponibilités et formulaire de demande de devis.
- **Packs événementiels** : comparaison de formules clés en main avec estimation tarifaire et économie réalisée.
- **Assistant DarEvent (IA)** : widget de messagerie flottant et intégré au tableau de bord, connecté à une API conversationnelle configurable (Gemini) pour orienter les organisateurs.

### Espace Organisateur / Client
- **Tableau de bord dédié** regroupant le compte à rebours avant l'événement, le suivi budgétaire, la checklist de préparation, les favoris, le récapitulatif des devis et l'assistant IA.
- **Gestion des favoris** pour centraliser et comparer rapidement les établissements sélectionnés.
- **Cycle complet des devis** : envoi d'une demande sur une salle ou une formule traiteur, suivi des statuts (`En attente`, `Réponse reçue`, `Accepté`, `Refusé`), puis validation ou refus de la proposition reçue.
- **Publication d'avis vérifiés** sur les prestataires consultés.

### Espace Prestataire
- **Tableau de bord analytique** : nombre de vues du profil, devis reçus, taux de réponse et note moyenne.
- **Traitement des demandes de devis** : consultation des besoins du client, envoi d'une proposition chiffrée (montant en MAD et message personnalisé).
- **Gestion complète de l'établissement** : édition des caractéristiques de la salle ou du traiteur, gestion des formules tarifaires, blocage/déblocage des dates de disponibilité, téléversement de photos et réponses aux avis.

### Espace Administration
- Indicateurs globaux de la plateforme.
- Validation des comptes prestataires en attente avant mise en ligne dans l'annuaire public.
- Supervision des utilisateurs.

---

## Parcours complet & Aperçus visuels

### 1. Découverte & recherche

#### Page d'accueil
Hero événementiel avec barre de recherche rapide, mise en avant des packs et sélection des lieux populaires.

![Page d'accueil DarEvent](screenshots/01-accueil.png)

#### Catalogue des salles — Vue Liste
Filtres dynamiques par ville, capacité minimale et budget maximal avec affichage en cartes structurées.

![Catalogue des salles - Vue liste](screenshots/02-salles-liste.png)

#### Catalogue des salles — Vue Carte interactive
Géolocalisation des salles sur carte OpenStreetMap/Leaflet avec marqueurs personnalisés et popups récapitulatifs.

![Catalogue des salles - Vue carte](screenshots/03-salles-carte.png)

#### Catalogue des traiteurs
Recherche par ville, type de cuisine et budget par personne.

![Catalogue des traiteurs](screenshots/04-traiteurs.png)

#### Packs événementiels & tarification
Comparaison des formules clés en main et de leurs prestations incluses.

![Packs événementiels et tarifs](screenshots/05-packs-tarifs.png)

---

### 2. Simulation d'une transaction de devis (de bout en bout)

#### Étape A — Tableau de bord côté client
Suivi centralisé de l'événement (compte à rebours, budget, checklist, favoris, demandes de devis et Assistant DarEvent).

![Tableau de bord client](screenshots/06-dashboard-client.png)

#### Étape B — Fiche salle & rédaction de la demande de devis
Consultation de la galerie photo, des tarifs (journée, soirée, week-end), des caractéristiques et soumission d'une demande de devis précise (date, nombre de participants, message).

![Rédaction de la demande de devis](screenshots/07-demande-devis-salle.png)

#### Étape C — Réception et réponse côté prestataire
Visualisation de la demande entrante dans le tableau de bord prestataire, chiffrage du montant proposé et envoi de la réponse détaillée au client.

![Réception et réponse du prestataire](screenshots/08-reponse-prestataire.png)

#### Étape D — Acceptation ou refus du devis côté client
Réception de la proposition tarifaire dans l'onglet *Mes demandes de devis* avec actions immédiates **Accepter** ou **Refuser**.

![Acceptation ou refus du devis côté client](screenshots/09-decision-client-devis.png)

---

## Stack technique

| Couche | Technologies |
|---|---|
| **Back-end** | PHP 8.3+, Laravel 13, Laravel Sanctum (authentification par jeton API) |
| **Front-end** | React 19, React Router DOM 7, Axios, Vite 8 |
| **Interface & style** | Tailwind CSS 3, PostCSS, polices `Montserrat` & `Open Sans` |
| **Cartographie** | Leaflet 1.9, React-Leaflet 5, OpenStreetMap |
| **Base de données** | MySQL 8.4 (export de démonstration fourni dans `database/darevent_demo.sql`) |
| **Assistant IA** | Endpoint `/api/ia/chat` configurable via API Gemini |

---

## Architecture du dépôt

```text
darevent-platform/
├── app/
│   ├── Http/Controllers/Api/   # Contrôleurs REST (auth, salles, traiteurs, packs, devis, avis, photos, admin, IA)
│   └── Models/                 # Modèles Eloquent et relations
├── config/                     # Configuration Laravel (filesystems, auth, cors, database...)
├── database/
│   ├── migrations/             # Schéma de base de données
│   ├── seeders/                # Seeders de données
│   └── darevent_demo.sql       # Export SQL complet (structure + données de démonstration)
├── resources/
│   ├── css/app.css             # Design system CSS DarEvent & directives Tailwind
│   ├── js/
│   │   ├── components/         # En-tête, pied de page, cartes, widgets dashboard, galerie, carte Leaflet
│   │   ├── contexts/           # Contexte d'authentification Sanctum
│   │   ├── pages/              # Pages publiques, espaces client, prestataire et administration
│   │   ├── services/           # Client HTTP Axios configuré
│   │   └── Routes.jsx          # Définition des routes React Router
│   └── views/welcome.blade.php # Point d'entrée SPA injectant Vite
├── routes/
│   ├── api.php                 # Routes API REST
│   └── web.php                 # Route catch-all SPA (hors /api et /storage)
├── storage/app/public/photos/  # Photographies de démonstration des établissements
├── .env.example                # Modèle de configuration d'environnement
├── tailwind.config.js          # Palette et typographie DarEvent
└── vite.config.js              # Configuration du bundler Vite
```

---

## Installation locale

### Prérequis
- **PHP** >= 8.3 (avec extensions `pdo_mysql`, `mbstring`, `fileinfo`, `openssl`, `curl`)
- **Composer**
- **Node.js** >= 18 & **npm**
- **MySQL** >= 8.0 (Laragon, XAMPP, Docker ou service local)

### Étapes d'installation

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/<votre-utilisateur>/darevent-platform.git
   cd darevent-platform
   ```

2. **Installer les dépendances PHP et JavaScript**
   ```bash
   composer install
   npm install
   ```

3. **Configurer l'environnement**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```
   Adapter ensuite les paramètres MySQL dans `.env` (`DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`).
   *(Optionnel : renseigner `GEMINI_API_KEY`, `GEMINI_API_URL` et `GEMINI_MODEL` pour activer les réponses en direct de l'Assistant DarEvent.)*

4. **Créer la base de données et importer les données de démonstration**
   Créer une base MySQL nommée `marocwedding` (ou ajuster `DB_DATABASE`), puis importer le dump fourni :
   ```bash
   mysql -u root -p marocwedding < database/darevent_demo.sql
   ```
   *(Vous pouvez également importer `database/darevent_demo.sql` depuis phpMyAdmin ou HeidiSQL.)*

5. **Créer le lien symbolique de stockage public**
   Permet d'exposer les photos de `storage/app/public/photos/` sur `/storage/photos/` :
   ```bash
   php artisan storage:link
   ```

6. **Compiler les assets front-end et démarrer l'application**
   ```bash
   npm run build
   php artisan serve
   ```
   L'application est alors accessible sur **http://127.0.0.1:8000**.

   > **Mode développement (rechargement à chaud)** : dans un second terminal, exécuter `npm run dev`. En cas de modification de `tailwind.config.js`, redémarrer le serveur Vite. Si vous revenez ensuite au build statique, vérifier que le fichier temporaire `public/hot` n'est plus présent.

---

## Aperçu de l'API REST

| Domaine | Méthodes & Endpoints principaux | Accès |
|---|---|---|
| **Authentification** | `POST /api/register`, `POST /api/login`, `POST /api/logout`, `GET /api/me` | Public / Sanctum |
| **Salles** | `GET /api/salles`, `GET /api/salles/{id}`, `POST /api/salles`, `PUT /api/salles/{id}` | Public (lecture) / Prestataire |
| **Traiteurs & formules** | `GET /api/traiteurs`, `GET /api/traiteurs/{id}`, `POST /api/traiteurs/{id}/formules` | Public (lecture) / Prestataire |
| **Packs** | `GET /api/packs`, `GET /api/packs/{id}` | Public |
| **Devis** | `POST /api/devis`, `GET /api/devis/mes-demandes`, `GET /api/devis/recus`, `PUT /api/devis/{id}/repondre`, `PUT /api/devis/{id}/accepter`, `PUT /api/devis/{id}/refuser` | Authentifié selon rôle |
| **Favoris, Avis & Médias** | `/api/favoris`, `/api/avis`, `/api/prestataires/{id}/photos`, `/api/prestataires/{id}/disponibilites` | Public (lecture) / Authentifié |
| **Assistant IA** | `POST /api/ia/chat`, `GET /api/ia/conversations/{sessionId}` | Public / Authentifié |
| **Administration** | `GET /api/admin/stats`, `GET /api/admin/prestataires/en-attente`, `PUT /api/admin/prestataires/{id}/valider`, `GET /api/admin/utilisateurs` | Administrateur |

---

## Captures d'écran attendues (`screenshots/`)

Pour que toutes les images s'affichent automatiquement dans ce `README.md`, placer vos captures dans un dossier `screenshots/` à la racine de la branche `main` avec les noms exacts suivants :

| Fichier | Écran correspondant |
|---|---|
| `screenshots/01-accueil.png` | Page d'accueil |
| `screenshots/02-salles-liste.png` | Page salles — Vue liste |
| `screenshots/03-salles-carte.png` | Page salles — Vue carte interactive |
| `screenshots/04-traiteurs.png` | Page traiteurs |
| `screenshots/05-packs-tarifs.png` | Page packs / tarifs |
| `screenshots/06-dashboard-client.png` | Tableau de bord côté client |
| `screenshots/07-demande-devis-salle.png` | Rédaction de la demande de devis sur la fiche salle |
| `screenshots/08-reponse-prestataire.png` | Réception et réponse au devis côté prestataire |
| `screenshots/09-decision-client-devis.png` | Acceptation ou refus du devis côté client |

---

## Auteur

- **Ismail Boutoucha**
- Contact : [i.boutoucha1130@uca.ac.ma](mailto:i.boutoucha1130@uca.ac.ma)
- Dépôt : `darevent-platform`

---

## Licence

Projet réalisé dans un cadre académique et professionnel. Tous droits réservés © DarEvent.
