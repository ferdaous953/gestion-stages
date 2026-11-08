package tn.enicarthage.gestion_stages.controller;

import tn.enicarthage.gestion_stages.dto.LoginRequest;
import tn.enicarthage.gestion_stages.dto.LoginResponse;
import tn.enicarthage.gestion_stages.dto.UtilisateurRequest;
import tn.enicarthage.gestion_stages.dto.UtilisateurResponse;
import tn.enicarthage.gestion_stages.model.Utilisateur;
import tn.enicarthage.gestion_stages.service.AuthService;

public class AuthController {

    private final AuthService service = new AuthService();

    // Convertit le model en DTO de reponse (sans mot de passe)
    private UtilisateurResponse versResponse(Utilisateur u) {
        return new UtilisateurResponse(u.getId(), u.getNom(), u.getEmail(), u.getRole(), u.getCreatedAt());
    }

    public UtilisateurResponse inscrire(UtilisateurRequest request) {
        return versResponse(service.inscrire(request));
    }

    public LoginResponse connecter(LoginRequest request) {
        String token = service.connecter(request);
        return new LoginResponse(token, versResponse(service.verifierToken(token)));
    }

    public void verifierToken(String token) {
        service.verifierToken(token);
    }

    // Utilisateur connecte (401 si le token est absent ou invalide)
    public Utilisateur utilisateurConnecte(String token) {
        return service.verifierToken(token);
    }

    public void deconnecter(String token) {
        service.deconnecter(token);
    }
}
