TP React / Express / SQLite : gestion de produits

Application web de gestion de produits, réalisée dans le cadre d'un TP. Elle associe un frontend React, une API Express (Node.js) et une base de données SQLite.

Fonctionnalités
- Afficher la liste des produits
- Ajouter un produit
- Modifier un produit
- Supprimer un produit
- Technologies
- Partie	Technologie
- Frontend	React
- Backend	Node.js, Express
- Base de données	SQLite
- Structure du projet
TP-React-Express-SQLite/
├── Backend/     # API Express et accès à la base SQLite
├── Frontend/    # Application React
└── .gitignore
Installation et lancement

Prérequis : Node.js installé sur ta machine.

<!-- À FAIRE : vérifie les commandes dans le fichier package.json de chaque dossier (section "scripts"), et corrige-les si besoin. -->
1. Cloner le dépôt
bash
git clone https://github.com/AlbanAGBOTA/TP-React-Express-SQLite.git
cd TP-React-Express-SQLite
2. Lancer le backend
bash
cd Backend
npm install
npm start ou
node --watch server.js

Le serveur démarre sur http://localhost:[PORT].

3. Lancer le frontend

Dans un deuxième terminal :

bash
cd Frontend
npm install
npm start

L'application s'ouvre sur http://localhost:[PORT].

API
Méthode	Route	Description
GET	/[route-produits]	Liste des produits
POST	/[route-produits]	Ajoute un produit
PUT	/[route-produits]/:id	Modifie un produit
DELETE	/[route-produits]/:id	Supprime un produit
Ce que j'ai appris
Créer une API REST avec Express
Connecter une application React à une API
Stocker et interroger des données avec SQLite
Auteur

Alban Igor AGBOTA : étudiant en Licence 3 à l'INSTA Paris, développeur web et mobile. GitHub : AlbanAGBOTA
