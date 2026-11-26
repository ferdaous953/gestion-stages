# gestion-stages — Passerelle

Application de gestion des stages et de l'alternance (projet fédérateur, ENICarthage).
Architecture **3-tiers** : React (présentation) → API Java (traitement) → MySQL (données).

```
Navigateur (React)  --HTTP/JSON-->  API Java :8081  --JDBC-->  MySQL :3306
```

## Organisation du projet

```
gestion-stages-main/
|-- backend/                        API Java (port 8081)
|   `-- src/main/java/tn/enicarthage/gestion_stages/
|       |-- Main.java               point d'entree : verifie MySQL puis demarre le serveur
|       |-- ApiServer.java          serveur HTTP (classe HttpServer de Java)
|       |-- router/Router.java      methode + URL -> bonne methode du controller ; erreurs -> codes HTTP
|       |-- controller/             recoit la demande, appelle le service, renvoie un DTO
|       |-- service/                regles metier, validations, droits (403), hachage des mots de passe
|       |-- dao/                    SEULE couche qui ecrit du SQL (JDBC + PreparedStatement)
|       |-- dto/                    objets echanges en JSON (Request = entree, Response = sortie)
|       |-- model/                  classes du diagramme : Utilisateur, Etudiant, Entreprise, Offre, Candidature, Statut
|       |-- exception/              erreurs metier -> 401, 403, 404, 405, 409
|       `-- config/DatabaseConnection.java   connexion MySQL + creation de la base (database.sql)
|
`-- frontend/                       site React (port 5173)
    `-- src/
        |-- App.jsx                 liste des pages (routes)
        |-- api/                    appels au backend (un fichier par ressource)
        |-- context/                utilisateur connecte (AuthContext), messages (NotificationContext)
        |-- hooks/useRequete.js     charge des donnees : donnees / chargement / erreur
        |-- pages/
        |   |-- auth/               Connexion, Inscription
        |   |-- etudiant/           Accueil, Offres (+ postuler), Mes candidatures
        |   |-- entreprise/         Accueil, Mes offres, Candidatures recues
        |   |-- ProfilPage.jsx      commun aux deux roles
        |-- components/
        |   |-- layout/             en-tete, menu, cadre des pages de connexion
        |   |-- ui/                 petits composants reutilisables (Bouton, Champ, Modale…)
        |   |-- offres/             carte, detail et formulaire d'une offre
        |   |-- candidatures/       postuler, detail, liste, suivi des etapes
        |   `-- profil/             progression du profil
        |-- utils/                  constantes (statuts, niveaux) et format des dates
        `-- styles/                 theme (couleurs) -> base -> layout -> composants -> pages
```

Chemin d'une requete dans le backend :

```
Router -> Controller -> Service -> DAO -> MySQL     (la reponse fait le chemin inverse)
```

## Lancer

1. **MySQL** : XAMPP -> Start sur la ligne MySQL.
2. **Base de donnees** (premiere fois seulement, efface les donnees existantes) : executer `DatabaseConnection.main()`.
3. **Backend**, depuis `backend/` :
   - avec Maven : `mvn compile exec:java`
   - sans Maven (PowerShell) :
     ```powershell
     $R = "$env:USERPROFILE\.m2\repository"
     $CP = "target\classes;$R\com\google\code\gson\gson\2.11.0\gson-2.11.0.jar;$R\com\mysql\mysql-connector-j\8.4.0\mysql-connector-j-8.4.0.jar;$R\com\google\protobuf\protobuf-java\3.25.1\protobuf-java-3.25.1.jar"
     javac -encoding UTF-8 -d target\classes -cp $CP (Get-ChildItem -Recurse src\main\java -Filter *.java).FullName
     Copy-Item -Recurse -Force src\main\resources\* target\classes\
     java -cp $CP tn.enicarthage.gestion_stages.Main
     ```
4. **Frontend**, depuis `frontend/` : `npm install` (premiere fois) puis `npm run dev` -> http://localhost:5173

Le frontend appelle `/api/...` ; Vite relaie vers `http://localhost:8081/...` (voir `frontend/vite.config.js`).

## Securite

- Mots de passe **haches** (SHA-256 + sel aleatoire, `service/HachageMotDePasse.java`), jamais renvoyes par l'API.
- Requetes SQL **preparees** (`PreparedStatement`) : pas d'injection SQL.
- Droits verifies dans les services : une entreprise ne modifie que ses offres et ne decide que sur ses candidatures,
  un utilisateur ne modifie ou supprime que son propre compte (sinon **403**).

## Authentification

1. `POST /auth/register` : creer un compte.
2. `POST /auth/login` : renvoie un `token`.
3. Pour toutes les autres routes, ajouter dans Postman l'onglet **Headers** :
   `Authorization` = `Bearer <token>` (sinon **401**).
4. `POST /auth/logout` : le token n'est plus valide.

## Tests Postman

Onglet **Body** -> **raw** -> **JSON** pour POST/PUT.

| Cas de test | Methode | URL | Corps | Token | Statut |
|---|---|---|---|---|---|
| Inscription | POST | /auth/register | `{"nom":"Ali","email":"ali@test.tn","motDePasse":"1234","role":"ETUDIANT"}` | non | 201 |
| Email deja utilise | POST | /auth/register | meme corps | non | 409 |
| Champ manquant | POST | /auth/register | `{"email":"x@test.tn"}` | non | 400 |
| Mauvais mot de passe | POST | /auth/login | `{"email":"ali@test.tn","motDePasse":"faux"}` | non | 401 |
| Connexion | POST | /auth/login | `{"email":"ali@test.tn","motDePasse":"1234"}` | non | 200 + token |
| Sans authentification | GET | /utilisateurs | aucun | non | 401 |
| Lister | GET | /utilisateurs | aucun | oui | 200 |
| Lire existant | GET | /utilisateurs/1 | aucun | oui | 200 |
| Lire inexistant | GET | /utilisateurs/9999 | aucun | oui | 404 |
| Creer | POST | /utilisateurs | `{"nom":"Sarra","email":"sarra@test.tn","motDePasse":"abcd","role":"ENTREPRISE"}` | oui | 201 |
| Modifier son compte | PUT | /utilisateurs/{son id} | `{"nom":"Ali B","email":"ali@test.tn","role":"ETUDIANT"}` | oui | 200 |
| Modifier le compte d'un autre | PUT | /utilisateurs/{autre id} | meme corps | oui | 403 |
| Donnees invalides | POST | /utilisateurs | `{"nom":"","email":"x","role":"AUTRE"}` | oui | 400 |
| Methode non autorisee | PATCH | /utilisateurs/1 | aucun | oui | 405 |
| Supprimer son compte | DELETE | /utilisateurs/{son id} | aucun | oui | 204 |
| Deconnexion | POST | /auth/logout | aucun | oui | 204 |
| Ancien token | GET | /utilisateurs | aucun | ancien | 401 |

Apres chaque requete qui modifie les donnees : `SELECT * FROM utilisateur;` dans MySQL.

## Frontend

Toutes les donnees viennent de MySQL via le backend : il faut lancer MySQL, le backend puis le frontend.
Les offres sont publiees par les comptes ENTREPRISE depuis l'interface (aucune donnee fictive).

```
page -> useRequete -> api/ (client.js) -> fetch /api -> backend
```

### Contrat REST attendu par le frontend

Toutes les routes sauf `/auth/register` et `/auth/login` exigent `Authorization: Bearer <token>`.
Erreurs : `{ "erreur": "message" }` avec 400 / 401 / 403 / 404 / 409.

| Methode | URL | Corps | Reponse |
|---|---|---|---|
| POST | /auth/register | `{nom,email,motDePasse,role}` + `{filiere,niveau,cv}` ou `{nomEntreprise,secteur,adresse}` | 201 |
| POST | /auth/login | `{email,motDePasse}` | 200 `{token, utilisateur}` |
| POST | /auth/logout | - | 204 |
| GET | /profil | - | 200 utilisateur + champs Etudiant ou Entreprise |
| PUT | /profil | memes champs | 200 |
| GET | /offres | - | 200 `[Offre]` |
| GET | /offres/{id} | - | 200 Offre ; 404 |
| GET | /offres/mes-offres | - (ENTREPRISE) | 200 `[Offre]` |
| POST | /offres | `{titre,description}` (ENTREPRISE) | 201 Offre |
| PUT | /offres/{id} | `{titre,description}` | 200 Offre |
| DELETE | /offres/{id} | - | 204 |
| GET | /candidatures | - (ETUDIANT : les siennes ; ENTREPRISE : recues) | 200 `[Candidature]` |
| POST | /candidatures | `{offreId,lettreMotivation}` (ETUDIANT) | 201 statut `EN_ATTENTE` ; 409 si deja postule |
| PUT | /candidatures/{id}/statut | `{statut: EN_ATTENTE \| ACCEPTE \| REFUSE}` (ENTREPRISE) | 200 |

```
Offre       = { idOffre, titre, description, createdAt, entreprise: { id, nomEntreprise, secteur, adresse } }
Candidature = { id, dateCandidature, lettreMotivation, statut, offre: Offre,
                etudiant: { id, nom, email, filiere, niveau, cv } }
```
