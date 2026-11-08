package tn.enicarthage.gestion_stages.controller;

import tn.enicarthage.gestion_stages.dto.OffreRequest;
import tn.enicarthage.gestion_stages.dto.OffreResponse;
import tn.enicarthage.gestion_stages.model.Utilisateur;
import tn.enicarthage.gestion_stages.service.OffreService;

import java.util.List;

public class OffreController {

    private final OffreService service = new OffreService();

    public List<OffreResponse> lister() {
        return service.lister().stream().map(Convertisseur::offre).toList();
    }

    public OffreResponse obtenir(int id) {
        return Convertisseur.offre(service.obtenir(id));
    }

    public List<OffreResponse> mesOffres(Utilisateur u) {
        return service.mesOffres(u).stream().map(Convertisseur::offre).toList();
    }

    public OffreResponse publier(Utilisateur u, OffreRequest request) {
        return Convertisseur.offre(service.publier(u, request));
    }

    public OffreResponse modifier(Utilisateur u, int id, OffreRequest request) {
        return Convertisseur.offre(service.modifier(u, id, request));
    }

    public void supprimer(Utilisateur u, int id) {
        service.supprimer(u, id);
    }
}
