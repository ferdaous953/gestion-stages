package tn.enicarthage.gestion_stages.controller;

import tn.enicarthage.gestion_stages.dto.UtilisateurRequest;
import tn.enicarthage.gestion_stages.dto.UtilisateurResponse;
import tn.enicarthage.gestion_stages.model.Utilisateur;
import tn.enicarthage.gestion_stages.service.UtilisateurService;

import java.util.List;

public class UtilisateurController {

    private final UtilisateurService service = new UtilisateurService();

    // Convertit le model en DTO de reponse (sans mot de passe)
    private UtilisateurResponse versResponse(Utilisateur u) {
        return new UtilisateurResponse(u.getId(), u.getNom(), u.getEmail(), u.getRole(), u.getCreatedAt());
    }

    public List<UtilisateurResponse> lister() {
        return service.lister().stream().map(this::versResponse).toList();
    }

    public UtilisateurResponse obtenir(int id) {
        return versResponse(service.obtenir(id));
    }

    public UtilisateurResponse creer(UtilisateurRequest request) {
        return versResponse(service.creer(request));
    }

    public UtilisateurResponse modifier(Utilisateur courant, int id, UtilisateurRequest request) {
        return versResponse(service.modifier(courant, id, request));
    }

    public void supprimer(Utilisateur courant, int id) {
        service.supprimer(courant, id);
    }
}
