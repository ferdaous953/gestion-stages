package tn.enicarthage.gestion_stages.service;

import tn.enicarthage.gestion_stages.dao.UtilisateurDao;
import tn.enicarthage.gestion_stages.dto.LoginRequest;
import tn.enicarthage.gestion_stages.dto.UtilisateurRequest;
import tn.enicarthage.gestion_stages.exception.ResourceNotFoundException;
import tn.enicarthage.gestion_stages.exception.UnauthorizedException;
import tn.enicarthage.gestion_stages.model.Utilisateur;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

public class AuthService {

    private final UtilisateurDao dao = new UtilisateurDao();
    private final UtilisateurService utilisateurService = new UtilisateurService();

    // Tokens des utilisateurs connectes : token -> id utilisateur
    // (gardes en memoire : un redemarrage du serveur deconnecte tout le monde)
    private final Map<String, Integer> tokens = new HashMap<>();

    // Inscription : memes regles que la creation d'un utilisateur
    public Utilisateur inscrire(UtilisateurRequest request) {
        return utilisateurService.creer(request);
    }

    // Connexion : verifie l'email et le mot de passe, puis cree un token
    public String connecter(LoginRequest request) {
        if (request == null || request.email() == null || request.motDePasse() == null) {
            throw new IllegalArgumentException("Email et mot de passe obligatoires.");
        }
        Utilisateur u = dao.trouverParEmail(request.email().trim());
        // Le mot de passe saisi est hache avec le sel stocke, puis compare au hash enregistre
        if (u == null || !HachageMotDePasse.verifier(request.motDePasse(), u.getMotDePasse())) {
            throw new UnauthorizedException("Email ou mot de passe incorrect.");
        }
        String token = UUID.randomUUID().toString();
        tokens.put(token, u.getId());
        return token;
    }

    // Retourne l'utilisateur du token, sinon 401
    public Utilisateur verifierToken(String token) {
        if (token == null || !tokens.containsKey(token)) {
            throw new UnauthorizedException("Authentification requise : token manquant ou invalide.");
        }
        try {
            return utilisateurService.obtenir(tokens.get(token));
        } catch (ResourceNotFoundException e) {
            // Compte supprime depuis la connexion : le token n'est plus valable
            tokens.remove(token);
            throw new UnauthorizedException("Authentification requise : compte inexistant.");
        }
    }

    public void deconnecter(String token) {
        verifierToken(token);
        tokens.remove(token);
    }
}
