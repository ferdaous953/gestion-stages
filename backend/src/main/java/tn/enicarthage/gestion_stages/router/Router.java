package tn.enicarthage.gestion_stages.router;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonDeserializer;
import com.google.gson.JsonPrimitive;
import com.google.gson.JsonSerializer;
import com.google.gson.JsonSyntaxException;
import com.sun.net.httpserver.HttpExchange;

import tn.enicarthage.gestion_stages.controller.AuthController;
import tn.enicarthage.gestion_stages.controller.CandidatureController;
import tn.enicarthage.gestion_stages.controller.OffreController;
import tn.enicarthage.gestion_stages.controller.ProfilController;
import tn.enicarthage.gestion_stages.controller.UtilisateurController;
import tn.enicarthage.gestion_stages.dto.CandidatureRequest;
import tn.enicarthage.gestion_stages.dto.LoginRequest;
import tn.enicarthage.gestion_stages.dto.OffreRequest;
import tn.enicarthage.gestion_stages.dto.ProfilRequest;
import tn.enicarthage.gestion_stages.dto.StatutRequest;
import tn.enicarthage.gestion_stages.dto.UtilisateurRequest;
import tn.enicarthage.gestion_stages.exception.ConflictException;
import tn.enicarthage.gestion_stages.exception.ForbiddenException;
import tn.enicarthage.gestion_stages.exception.MethodNotAllowedException;
import tn.enicarthage.gestion_stages.exception.ResourceNotFoundException;
import tn.enicarthage.gestion_stages.exception.UnauthorizedException;
import tn.enicarthage.gestion_stages.model.Utilisateur;

import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class Router {

    // Represente une reponse HTTP (statut + corps JSON)
    private record Reponse(int statut, String corps) {
    }

    // Gson configure pour gerer LocalDate / LocalDateTime
    private final Gson gson = new GsonBuilder()
            .registerTypeAdapter(LocalDate.class,
                    (JsonSerializer<LocalDate>) (src, type, ctx) -> new JsonPrimitive(src.toString()))
            .registerTypeAdapter(LocalDate.class,
                    (JsonDeserializer<LocalDate>) (json, type, ctx) ->
                            json.isJsonNull() ? null : LocalDate.parse(json.getAsString()))
            .registerTypeAdapter(LocalDateTime.class,
                    (JsonSerializer<LocalDateTime>) (src, type, ctx) -> new JsonPrimitive(src.toString()))
            .registerTypeAdapter(LocalDateTime.class,
                    (JsonDeserializer<LocalDateTime>) (json, type, ctx) ->
                            json.isJsonNull() ? null : LocalDateTime.parse(json.getAsString()))
            .create();

    // Controleurs injectes (instancies directement ici)
    private final AuthController authController = new AuthController();
    private final UtilisateurController utilisateurController = new UtilisateurController();
    private final OffreController offreController = new OffreController();
    private final CandidatureController candidatureController = new CandidatureController();
    private final ProfilController profilController = new ProfilController();

    // Point d'entree unique pour toutes les requetes HTTP
    public void dispatcher(HttpExchange exchange) throws IOException {
        ajouterEntetesCors(exchange);

        // Preflight : le navigateur demande la permission avant POST/PUT/DELETE.
        if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
            exchange.sendResponseHeaders(204, -1);
            exchange.close();
            return;
        }

        String methode = exchange.getRequestMethod();
        String chemin = exchange.getRequestURI().getPath();
        String[] segments = chemin.split("/");

        try {
            Reponse reponse = router(methode, segments, exchange);
            envoyer(exchange, reponse.statut(), reponse.corps());
        } catch (UnauthorizedException e) {
            envoyer(exchange, 401, messageErreur(e));
        } catch (ForbiddenException e) {
            envoyer(exchange, 403, messageErreur(e));
        } catch (ResourceNotFoundException e) {
            envoyer(exchange, 404, messageErreur(e));
        } catch (MethodNotAllowedException e) {
            envoyer(exchange, 405, messageErreur(e));
        } catch (ConflictException e) {
            envoyer(exchange, 409, messageErreur(e));
        } catch (IllegalArgumentException e) {
            envoyer(exchange, 400, messageErreur(e));
        } catch (Exception e) {
            envoyer(exchange, 500, messageErreur(e));
        }
    }

    // Dispatch par premiere ressource (/utilisateurs, /offres, ...)
    private Reponse router(String methode, String[] segments, HttpExchange exchange) throws IOException {
        if (segments.length < 2 || segments[1].isBlank()) {
            throw new ResourceNotFoundException("Route vide ou inconnue.");
        }

        switch (segments[1]) {
            case "auth":
                return routesAuth(methode, segments, exchange);
            case "utilisateurs":
                // Route protegee : il faut etre connecte (sinon 401)
                authController.verifierToken(token(exchange));
                return routesUtilisateur(methode, segments, exchange);
            case "offres":
                return routesOffre(methode, segments, exchange, authController.utilisateurConnecte(token(exchange)));
            case "candidatures":
                return routesCandidature(methode, segments, exchange, authController.utilisateurConnecte(token(exchange)));
            case "profil":
                return routesProfil(methode, segments, exchange, authController.utilisateurConnecte(token(exchange)));
            default:
                throw new ResourceNotFoundException("Route inconnue : /" + segments[1]);
        }
    }

    // ---------------------------------------------------------
    // Routes d'authentification
    // POST /auth/register
    // POST /auth/login    -> renvoie un token
    // POST /auth/logout   (en-tete Authorization: Bearer <token>)
    // ---------------------------------------------------------
    private Reponse routesAuth(String methode, String[] segments, HttpExchange exchange) throws IOException {
        if (segments.length == 3 && methode.equals("POST")) {
            switch (segments[2]) {
                case "register": {
                    // Creer un compte
                    UtilisateurRequest request = lireCorps(exchange, UtilisateurRequest.class);
                    return new Reponse(201, gson.toJson(authController.inscrire(request)));
                }
                case "login": {
                    // Se connecter avec email + mot de passe
                    LoginRequest request = lireCorps(exchange, LoginRequest.class);
                    return new Reponse(200, gson.toJson(authController.connecter(request)));
                }
                case "logout":
                    // Se deconnecter : le token n'est plus valide
                    authController.deconnecter(token(exchange));
                    return new Reponse(204, "");
            }
        }

        throw new ResourceNotFoundException("Route inconnue : /" + String.join("/", segments));
    }

    // ---------------------------------------------------------
    // Routes pour la ressource Utilisateur
    // GET /utilisateurs
    // GET /utilisateurs/{id}
    // POST /utilisateurs
    // PUT /utilisateurs/{id}
    // DELETE /utilisateurs/{id}
    // ---------------------------------------------------------
    private Reponse routesUtilisateur(String methode, String[] segments, HttpExchange exchange) throws IOException {
        if (segments.length == 2) {
            switch (methode) {
                case "GET":
                    // Lister tous les utilisateurs
                    return new Reponse(200, gson.toJson(utilisateurController.lister()));
                case "POST": {
                    // Creer un utilisateur (lecture du corps JSON -> DTO)
                    UtilisateurRequest request = lireCorps(exchange, UtilisateurRequest.class);
                    return new Reponse(201, gson.toJson(utilisateurController.creer(request)));
                }
                default:
                    throw new MethodNotAllowedException("Methode non supportee : " + methode + " /utilisateurs");
            }
        }

        if (segments.length == 3) {
            int id = entier(segments[2]);
            switch (methode) {
                case "GET":
                    // Obtenir un utilisateur par ID
                    return new Reponse(200, gson.toJson(utilisateurController.obtenir(id)));
                case "PUT": {
                    // Modifier un utilisateur par ID
                    UtilisateurRequest request = lireCorps(exchange, UtilisateurRequest.class);
                    return new Reponse(200, gson.toJson(utilisateurController.modifier(id, request)));
                }
                case "DELETE":
                    // Supprimer un utilisateur par ID
                    utilisateurController.supprimer(id);
                    return new Reponse(204, "");
                default:
                    throw new MethodNotAllowedException("Methode non supportee : " + methode + " /utilisateurs/{id}");
            }
        }

        throw new ResourceNotFoundException("Route inconnue : /" + String.join("/", segments));
    }

    // ---------------------------------------------------------
    // Routes Offre (utilisateur connecte)
    // GET    /offres               consulter les offres
    // GET    /offres/mes-offres    offres de l'entreprise connectee
    // GET    /offres/{id}
    // POST   /offres               publier une offre (ENTREPRISE)
    // PUT    /offres/{id}          (ENTREPRISE proprietaire)
    // DELETE /offres/{id}          (ENTREPRISE proprietaire)
    // ---------------------------------------------------------
    private Reponse routesOffre(String methode, String[] segments, HttpExchange exchange, Utilisateur u)
            throws IOException {
        if (segments.length == 2) {
            switch (methode) {
                case "GET":
                    return new Reponse(200, gson.toJson(offreController.lister()));
                case "POST":
                    return new Reponse(201, gson.toJson(offreController.publier(u, lireCorps(exchange, OffreRequest.class))));
                default:
                    throw new MethodNotAllowedException("Methode non supportee : " + methode + " /offres");
            }
        }

        if (segments.length == 3 && segments[2].equals("mes-offres")) {
            if (!methode.equals("GET")) {
                throw new MethodNotAllowedException("Methode non supportee : " + methode + " /offres/mes-offres");
            }
            return new Reponse(200, gson.toJson(offreController.mesOffres(u)));
        }

        if (segments.length == 3) {
            int id = entier(segments[2]);
            switch (methode) {
                case "GET":
                    return new Reponse(200, gson.toJson(offreController.obtenir(id)));
                case "PUT":
                    return new Reponse(200, gson.toJson(offreController.modifier(u, id, lireCorps(exchange, OffreRequest.class))));
                case "DELETE":
                    offreController.supprimer(u, id);
                    return new Reponse(204, "");
                default:
                    throw new MethodNotAllowedException("Methode non supportee : " + methode + " /offres/{id}");
            }
        }

        throw new ResourceNotFoundException("Route inconnue : /" + String.join("/", segments));
    }

    // ---------------------------------------------------------
    // Routes Candidature (utilisateur connecte)
    // GET  /candidatures               ETUDIANT : les siennes / ENTREPRISE : recues
    // POST /candidatures               postuler (ETUDIANT) -> statut EN_ATTENTE
    // PUT  /candidatures/{id}/statut   accepter / refuser (ENTREPRISE)
    // ---------------------------------------------------------
    private Reponse routesCandidature(String methode, String[] segments, HttpExchange exchange, Utilisateur u)
            throws IOException {
        if (segments.length == 2) {
            switch (methode) {
                case "GET":
                    return new Reponse(200, gson.toJson(candidatureController.lister(u)));
                case "POST":
                    return new Reponse(201, gson.toJson(
                            candidatureController.postuler(u, lireCorps(exchange, CandidatureRequest.class))));
                default:
                    throw new MethodNotAllowedException("Methode non supportee : " + methode + " /candidatures");
            }
        }

        if (segments.length == 4 && segments[3].equals("statut")) {
            if (!methode.equals("PUT")) {
                throw new MethodNotAllowedException("Methode non supportee : " + methode + " /candidatures/{id}/statut");
            }
            return new Reponse(200, gson.toJson(candidatureController.changerStatut(
                    u, entier(segments[2]), lireCorps(exchange, StatutRequest.class))));
        }

        throw new ResourceNotFoundException("Route inconnue : /" + String.join("/", segments));
    }

    // ---------------------------------------------------------
    // Routes Profil (utilisateur connecte)
    // GET /profil   utilisateur + champs Etudiant ou Entreprise
    // PUT /profil
    // ---------------------------------------------------------
    private Reponse routesProfil(String methode, String[] segments, HttpExchange exchange, Utilisateur u)
            throws IOException {
        if (segments.length != 2) {
            throw new ResourceNotFoundException("Route inconnue : /" + String.join("/", segments));
        }
        switch (methode) {
            case "GET":
                return new Reponse(200, gson.toJson(profilController.obtenir(u)));
            case "PUT":
                return new Reponse(200, gson.toJson(profilController.modifier(u, lireCorps(exchange, ProfilRequest.class))));
            default:
                throw new MethodNotAllowedException("Methode non supportee : " + methode + " /profil");
        }
    }

    // En-tetes CORS : autorise un appel direct depuis le frontend (sans proxy)
    private void ajouterEntetesCors(HttpExchange exchange) {
        exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        exchange.getResponseHeaders().add("Access-Control-Allow-Headers", "Content-Type, Authorization");
    }

    // Lit le corps de la requete et le convertit en objet Java (DTO)
    private <T> T lireCorps(HttpExchange exchange, Class<T> classe) throws IOException {
        String corps = new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
        if (corps.isBlank()) {
            throw new IllegalArgumentException("Corps de la requete vide.");
        }
        try {
            return gson.fromJson(corps, classe);
        } catch (JsonSyntaxException e) {
            throw new IllegalArgumentException("JSON invalide.");
        }
    }

    // Lit le token dans l'en-tete "Authorization: Bearer <token>"
    private String token(HttpExchange exchange) {
        String entete = exchange.getRequestHeaders().getFirst("Authorization");
        if (entete == null || !entete.startsWith("Bearer ")) {
            return null;
        }
        return entete.substring(7);
    }

    // Convertit l'id de l'URL en entier (400 si invalide)
    private int entier(String valeur) {
        try {
            return Integer.parseInt(valeur);
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException("Identifiant invalide : " + valeur);
        }
    }

    // Construit un JSON d'erreur minimal : {"erreur":"..."}
    private String messageErreur(Exception e) {
        String message = e.getMessage() == null ? "Erreur inconnue" : e.getMessage();
        message = message.replace("\\", "/").replace("\"", "'");
        return "{\"erreur\":\"" + message + "\"}";
    }

    // Envoie la reponse HTTP avec statut et corps JSON
    private void envoyer(HttpExchange exchange, int statut, String corps) throws IOException {
        byte[] bytes = corps == null ? new byte[0] : corps.getBytes(StandardCharsets.UTF_8);
        if (bytes.length > 0) {
            exchange.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
            exchange.sendResponseHeaders(statut, bytes.length);
            try (OutputStream os = exchange.getResponseBody()) {
                os.write(bytes);
            }
        } else {
            // Reponse sans corps (ex. 204 No Content)
            exchange.sendResponseHeaders(statut, -1);
            exchange.close();
        }
    }
}