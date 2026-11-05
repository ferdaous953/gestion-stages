package tn.enicarthage.gestion_stages.controller;

import tn.enicarthage.gestion_stages.dto.OffreRequest;
import tn.enicarthage.gestion_stages.dto.OffreResponse;
import tn.enicarthage.gestion_stages.model.Offre;
import tn.enicarthage.gestion_stages.service.OffreService;

import java.util.List;

public class OffreController {

    private final OffreService service = new OffreService();

    private OffreResponse versResponse(Offre o) {
        return new OffreResponse(o.getId(), o.getEntrepriseId(), o.getTitre(),
                o.getDescription(), o.getCreatedAt());
    }

    public List<OffreResponse> lister() {
        return service.lister().stream().map(this::versResponse).toList();
    }

    public OffreResponse obtenir(int id) {
        return versResponse(service.obtenir(id));
    }

    public OffreResponse creer(OffreRequest request) {
        return versResponse(service.creer(request));
    }

    public OffreResponse modifier(int id, OffreRequest request) {
        return versResponse(service.modifier(id, request));
    }

    public void supprimer(int id) {
        service.supprimer(id);
    }
}