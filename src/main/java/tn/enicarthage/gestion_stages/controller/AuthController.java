package tn.enicarthage.gestion_stages.controller;

import tn.enicarthage.gestion_stages.dto.LoginRequest;
import tn.enicarthage.gestion_stages.dto.UtilisateurRequest;
import tn.enicarthage.gestion_stages.dto.UtilisateurResponse;
import tn.enicarthage.gestion_stages.model.Utilisateur;
import tn.enicarthage.gestion_stages.service.AuthService;
import tn.enicarthage.gestion_stages.service.UtilisateurService;

public class AuthController {

    private final AuthService authService = new AuthService();
    private final UtilisateurService utilisateurService = new UtilisateurService();

    private UtilisateurResponse versResponse(Utilisateur u) {
        return new UtilisateurResponse(u.getId(), u.getNom(), u.getEmail(), u.getRole(), u.getCreatedAt());
    }

    public UtilisateurResponse login(LoginRequest request) {
        return versResponse(authService.login(request));
    }

    public UtilisateurResponse inscrire(UtilisateurRequest request) {
        return versResponse(utilisateurService.creer(request));
    }
}
