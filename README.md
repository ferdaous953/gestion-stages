# gestion-stages

```
Main -> ApiServer -> Router -> Controller -> Service -> DAO -> DatabaseConnection -> MySQL
```

## Structure

```
gestion-stages-main/
|-- backend/    <-- Java (Maven) : API sur http://localhost:8081
|-- frontend/   <-- React (Vite) : http://localhost:5173
|-- .gitignore
`-- README.md
```

## Lancer

1. Demarrer MySQL (XAMPP -> Start sur la ligne MySQL).
2. Premiere fois seulement, creer la base depuis `backend/` : executer `DatabaseConnection.main()`.
3. Backend : `cd backend` puis `mvn compile exec:java` -> `http://localhost:8081`.
4. Frontend : `cd frontend` puis `npm install` (premiere fois) et `npm run dev` -> `http://localhost:5173`.

Le frontend appelle `/api/...` ; Vite relaie vers `http://localhost:8081/...` (voir `frontend/vite.config.js`).

## Authentification

1. `POST /auth/register` : creer un compte.
2. `POST /auth/login` : renvoie un `token`.
3. Pour toutes les routes `/utilisateurs`, ajouter dans Postman l'onglet **Headers** :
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
| Modifier | PUT | /utilisateurs/2 | `{"nom":"Sarra B","email":"sarra@test.tn","role":"ENTREPRISE"}` | oui | 200 |
| Donnees invalides | POST | /utilisateurs | `{"nom":"","email":"x","role":"AUTRE"}` | oui | 400 |
| Methode non autorisee | PATCH | /utilisateurs/1 | aucun | oui | 405 |
| Supprimer | DELETE | /utilisateurs/2 | aucun | oui | 204 |
| Deconnexion | POST | /auth/logout | aucun | oui | 204 |
| Ancien token | GET | /utilisateurs | aucun | ancien | 401 |

Apres chaque requete qui modifie les donnees : `SELECT * FROM utilisateur;` dans MySQL.

## Frontend

Toutes les donnees viennent de MySQL via le backend : il faut lancer MySQL, le backend puis le frontend.
Les offres sont publiees par les comptes ENTREPRISE depuis l'interface (aucune donnee fictive).

```
pages/ -> hooks/ -> api/ (client.js) -> fetch /api -> backend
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
