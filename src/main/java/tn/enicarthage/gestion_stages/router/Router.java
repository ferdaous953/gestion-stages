package tn.enicarthage.gestion_stages.router;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonDeserializer;
import com.google.gson.JsonPrimitive;
import com.google.gson.JsonSerializer;
import com.google.gson.JsonSyntaxException;
import com.sun.net.httpserver.HttpExchange;

import tn.enicarthage.gestion_stages.controller.OffreController;
import tn.enicarthage.gestion_stages.controller.UtilisateurController;
import tn.enicarthage.gestion_stages.dto.OffreRequest;
import tn.enicarthage.gestion_stages.dto.UtilisateurRequest;
import tn.enicarthage.gestion_stages.exception.ResourceNotFoundException;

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
    private final UtilisateurController utilisateurController = new UtilisateurController();
    private final OffreController offreController = new OffreController();

    // Point d'entree unique pour toutes les requetes HTTP
    public void dispatcher(HttpExchange exchange) throws IOException {
        String methode = exchange.getRequestMethod();
        String chemin = exchange.getRequestURI().getPath();
        String[] segments = chemin.split("/");

        try {
            Reponse reponse = router(methode, segments, exchange);
            envoyer(exchange, reponse.statut(), reponse.corps());
        } catch (ResourceNotFoundException e) {
            envoyer(exchange, 404, messageErreur(e));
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
            case "utilisateurs":
                return routesUtilisateur(methode, segments, exchange);
            case "offres":
                return routesOffre(methode, segments, exchange);
            default:
                throw new ResourceNotFoundException("Route inconnue : /" + segments[1]);
        }
    }

    // ---------------------------------------------------------
    // Routes pour la ressource Utilisateur
    // ---------------------------------------------------------
    private Reponse routesUtilisateur(String methode, String[] segments, HttpExchange exchange) throws IOException {
        if (segments.length == 2) {
            switch (methode) {
                case "GET":
                    return new Reponse(200, gson.toJson(utilisateurController.lister()));
                case "POST": {
                    UtilisateurRequest request = lireCorps(exchange, UtilisateurRequest.class);
                    return new Reponse(201, gson.toJson(utilisateurController.creer(request)));
                }
                default:
                    throw new IllegalArgumentException("Methode non supportee : " + methode + " /utilisateurs");
            }
        }

        if (segments.length == 3) {
            int id = entier(segments[2]);
            switch (methode) {
                case "GET":
                    return new Reponse(200, gson.toJson(utilisateurController.obtenir(id)));
                case "PUT": {
                    UtilisateurRequest request = lireCorps(exchange, UtilisateurRequest.class);
                    return new Reponse(200, gson.toJson(utilisateurController.modifier(id, request)));
                }
                case "DELETE":
                    utilisateurController.supprimer(id);
                    return new Reponse(204, "");
                default:
                    throw new IllegalArgumentException("Methode non supportee : " + methode + " /utilisateurs/{id}");
            }
        }

        throw new ResourceNotFoundException("Route inconnue : /" + String.join("/", segments));
    }

    // ---------------------------------------------------------
    // Routes pour la ressource Offre
    // GET /offres
    // GET /offres/{id}
    // POST /offres
    // PUT /offres/{id}
    // DELETE /offres/{id}
    // ---------------------------------------------------------
    private Reponse routesOffre(String methode, String[] segments, HttpExchange exchange) throws IOException {
        if (segments.length == 2) {
            switch (methode) {
                case "GET":
                    return new Reponse(200, gson.toJson(offreController.lister()));
                case "POST": {
                    OffreRequest request = lireCorps(exchange, OffreRequest.class);
                    return new Reponse(201, gson.toJson(offreController.creer(request)));
                }
                default:
                    throw new IllegalArgumentException("Methode non supportee : " + methode + " /offres");
            }
        }

        if (segments.length == 3) {
            int id = entier(segments[2]);
            switch (methode) {
                case "GET":
                    return new Reponse(200, gson.toJson(offreController.obtenir(id)));
                case "PUT": {
                    OffreRequest request = lireCorps(exchange, OffreRequest.class);
                    return new Reponse(200, gson.toJson(offreController.modifier(id, request)));
                }
                case "DELETE":
                    offreController.supprimer(id);
                    return new Reponse(204, "");
                default:
                    throw new IllegalArgumentException("Methode non supportee : " + methode + " /offres/{id}");
            }
        }

        throw new ResourceNotFoundException("Route inconnue : /" + String.join("/", segments));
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
            exchange.sendResponseHeaders(statut, -1);
            exchange.close();
        }
    }
}