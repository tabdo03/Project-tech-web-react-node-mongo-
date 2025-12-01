🍳 Plateforme de Partage de Recettes de Cuisine
Application web full-stack permettant aux utilisateurs de partager, découvrir et sauvegarder des recettes de cuisine.

Une plateforme moderne et intuitive pour les passionnés de cuisine avec :

🔐 Authentification sécurisée (JWT)
📝 CRUD complet des recettes
💬 Système de commentaires
⭐ Gestion des favoris
🔍 Recherche et filtres avancés
📱 Interface responsive

🚀 Démarrage Rapide
Prérequis

Node.js v14 ou supérieur
MongoDB v5.0 ou supérieur
npm ou yarn

Installation

Cloner le repository

bashgit clone https://github.com/votre-username/recipe-platform.git
cd recipe-platform

Installer le Backend

bashcd backend
npm install
cp .env.example .env
# Configurer vos variables d'environnement dans .env

Installer le Frontend

bashcd ../frontend
npm install

Démarrer MongoDB

bash# Sous Linux/Mac
sudo systemctl start mongodb

# Sous Windows
net start MongoDB

Peupler la base de données (optionnel)

bashcd backend
npm run seed -i

Lancer l'application

Terminal 1 (Backend):
bashcd backend
npm run dev
Terminal 2 (Frontend):
bashcd frontend
npm start
L'application sera accessible sur http://localhost:3000
🏗️ Structure du Projet
recipe-platform/
├── backend/                # Serveur Node.js/Express
│   ├── models/            # Modèles Mongoose
│   ├── routes/            # Routes API
│   ├── middleware/        # Middlewares
│   ├── utils/             # Utilitaires
│   └── server.js          # Point d'entrée
│
├── frontend/              # Application React
│   ├── src/
│   │   ├── components/   # Composants React
│   │   ├── pages/        # Pages
│   │   └── services/     # Services API
│   └── package.json
│
└── docs/                  # Documentation
🛠️ Technologies
Backend

Node.js - Runtime JavaScript
Express.js - Framework web
MongoDB - Base de données NoSQL
Mongoose - ODM MongoDB
JWT - Authentification
bcrypt - Hashage des mots de passe

Frontend

React.js - Bibliothèque UI
Tailwind CSS - Framework CSS
Lucide React - Icônes
Fetch API - Requêtes HTTP

📚 Documentation API
Authentification
Inscription
httpPOST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
Connexion
httpPOST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
Recettes
Obtenir toutes les recettes
httpGET /api/recipes?page=1&limit=10&search=couscous
Créer une recette
httpPOST /api/recipes
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Couscous Tunisien",
  "ingredients": ["semoule", "viande", "légumes"],
  "instructions": "Préparation...",
  "prepTime": "2h"
}
Pour la documentation complète, consultez Documentation API
🔐 Sécurité

✅ Authentification JWT
✅ Hashage bcrypt des mots de passe
✅ Protection CORS
✅ Rate limiting
✅ Validation des données
✅ Headers sécurisés (Helmet)

🧪 Tests
bash# Tests backend
cd backend
npm test

# Tests frontend
cd frontend
npm test
📦 Scripts Disponibles
Backend
bashnpm start          # Démarrer en production
npm run dev        # Démarrer en développement (nodemon)
npm run seed -i    # Importer des données de test
npm run seed -d    # Supprimer toutes les données
npm test           # Lancer les tests
Frontend
bashnpm start          # Démarrer le serveur de développement
npm run build      # Build pour la production
npm test           # Lancer les tests
🚀 Déploiement
Backend (Heroku)
bashheroku create recipe-platform-api
heroku addons:create mongolab
heroku config:set JWT_SECRET=votre_secret
git push heroku main
Frontend (Vercel)
bashvercel
Voir Guide de Déploiement pour plus de détails.
🤝 Contribution
Les contributions sont les bienvenues ! Pour contribuer :

Fork le projet
Créer une branche (git checkout -b feature/AmazingFeature)
Commit les changements (git commit -m 'Add AmazingFeature')
Push vers la branche (git push origin feature/AmazingFeature)
Ouvrir une Pull Request

Consultez CONTRIBUTING.md pour plus de détails.
📝 Variables d'Environnement
Créez un fichier .env dans le dossier backend :
envNODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/recipe-platform
JWT_SECRET=votre_secret_ultra_securise
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000