package tn.enicarthage.gestion_stages.service;

import tn.enicarthage.gestion_stages.dao.UtilisateurDao;
import tn.enicarthage.gestion_stages.dto.LoginRequest;
import tn.enicarthage.gestion_stages.exception.AuthentificationException;
import tn.enicarthage.gestion_stages.model.Utilisateur;
import tn.enicarthage.gestion_stages.util.MotDePasseUtil;

public class AuthService {

    private final UtilisateurDao dao = new UtilisateurDao();

    public Utilisateur login(LoginRequest request) {
        if (request == null
                || request.email() == null || request.email().isBlank()
                || request.motDePasse() == null || request.motDePasse().isBlank()) {
            throw new IllegalArgumentException("Email et mot de passe obligatoires.");
        }

        Utilisateur utilisateur = dao.trouverParEmail(request.email().trim())
                .orElseThrow(() -> new AuthentificationException("Email ou mot de passe incorrect."));

        if (!MotDePasseUtil.verifier(request.motDePasse(), utilisateur.getMotDePasse())) {
            throw new AuthentificationException("Email ou mot de passe incorrect.");
        }
        return utilisateur;
    }
}
