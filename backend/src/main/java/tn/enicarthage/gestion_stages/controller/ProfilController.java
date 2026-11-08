package tn.enicarthage.gestion_stages.controller;

import tn.enicarthage.gestion_stages.dto.ProfilRequest;
import tn.enicarthage.gestion_stages.dto.ProfilResponse;
import tn.enicarthage.gestion_stages.model.Utilisateur;
import tn.enicarthage.gestion_stages.service.ProfilService;

public class ProfilController {

    private final ProfilService service = new ProfilService();

    public ProfilResponse obtenir(Utilisateur u) {
        return Convertisseur.profil(service.obtenir(u));
    }

    public ProfilResponse modifier(Utilisateur u, ProfilRequest request) {
        return Convertisseur.profil(service.modifier(u, request));
    }
}
