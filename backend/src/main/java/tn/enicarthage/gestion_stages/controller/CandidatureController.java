package tn.enicarthage.gestion_stages.controller;

import tn.enicarthage.gestion_stages.dto.CandidatureRequest;
import tn.enicarthage.gestion_stages.dto.CandidatureResponse;
import tn.enicarthage.gestion_stages.dto.StatutRequest;
import tn.enicarthage.gestion_stages.model.Utilisateur;
import tn.enicarthage.gestion_stages.service.CandidatureService;

import java.util.List;

public class CandidatureController {

    private final CandidatureService service = new CandidatureService();

    public List<CandidatureResponse> lister(Utilisateur u) {
        return service.lister(u).stream().map(Convertisseur::candidature).toList();
    }

    public CandidatureResponse postuler(Utilisateur u, CandidatureRequest request) {
        return Convertisseur.candidature(service.postuler(u, request));
    }

    public CandidatureResponse changerStatut(Utilisateur u, int id, StatutRequest request) {
        return Convertisseur.candidature(service.changerStatut(u, id, request));
    }
}
