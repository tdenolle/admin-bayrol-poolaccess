# admin-bayrol-poolaccess

Interface d'administration front-end pour [api-bayrol-poolaccess](../api-bayrol-poolaccess).

Construit avec **Vue 3** (Composition API) + **Vite** + **Vuetify 3**.

## Fonctionnalités

| Section | Routes API | Description |
|---|---|---|
| Erreurs | `GET /admin/errors` `GET /admin/errors/:serial` `DELETE /admin/errors/:serial` | Consultation et suppression des erreurs par numéro de série |
| Mises à jour | `GET /admin/updates` `DELETE /admin/updates/:serial` | Suivi des appareils qui vérifient leurs mises à jour |
| Version | `GET /admin/version` | Version déployée de l'API |

## Prérequis

- Node.js ≥ 18
- L'API `api-bayrol-poolaccess` en cours d'exécution sur `http://localhost:5000`

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

Le proxy Vite redirige automatiquement `/admin/*` vers `http://localhost:5000/admin/*`.

Au premier lancement, cliquer sur l'icône clé (🔑) dans la barre latérale pour saisir la clé API (`ADMIN_API_KEY`).

## Production

```bash
npm run build
```

Les fichiers générés dans `dist/` peuvent être servis par n'importe quel serveur web statique (nginx, etc.).

## Deploiement 
Aller en ssh sur le serveur de déploiement, taper la commande suivante

```bash
gh run --repo tdenolle/admin-bayrol-poolaccess download
```

et selectionner l'artifact dist.