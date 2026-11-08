package tn.enicarthage.gestion_stages.service;

import tn.enicarthage.gestion_stages.dao.OffreDao;
import tn.enicarthage.gestion_stages.dto.OffreRequest;
import tn.enicarthage.gestion_stages.exception.ForbiddenException;
import tn.enicarthage.gestion_stages.exception.ResourceNotFoundException;
import tn.enicarthage.gestion_stages.model.Entreprise;
import tn.enicarthage.gestion_stages.model.Offre;
import tn.enicarthage.gestion_stages.model.Utilisateur;

import java.util.List;

public class OffreService {

    private final OffreDao dao = new OffreDao();
    private final ProfilService profilService = new ProfilService();

    // Consulter les offres
    public List<Offre> lister() {
        return dao.trouverToutes();
    }

    public Offre obtenir(int idOffre) {
        Offre o = dao.trouverParId(idOffre);
        if (o == null) {
            throw new ResourceNotFoundException("Offre introuvable : " + idOffre);
        }
        return o;
    }

    public List<Offre> mesOffres(Utilisateur u) {
        return dao.trouverParEntreprise(profilService.entreprise(u).getIdEntreprise());
    }

    // Publier une offre
    public Offre publier(Utilisateur u, OffreRequest request) {
        valider(request);
        Entreprise e = profilService.entreprise(u);
        int id = dao.inserer(e.getIdEntreprise(), request.titre().trim(), description(request));
        return obtenir(id);
    }

    public Offre modifier(Utilisateur u, int idOffre, OffreRequest request) {
        valider(request);
        verifierProprietaire(u, idOffre);
        dao.modifier(idOffre, request.titre().trim(), description(request));
        return obtenir(idOffre);
    }

    public void supprimer(Utilisateur u, int idOffre) {
        verifierProprietaire(u, idOffre);
        dao.supprimer(idOffre);
    }

    // Une entreprise ne peut modifier que ses propres offres
    private void verifierProprietaire(Utilisateur u, int idOffre) {
        Entreprise e = profilService.entreprise(u);
        if (obtenir(idOffre).getEntreprise().getIdEntreprise() != e.getIdEntreprise()) {
            throw new ForbiddenException("Cette offre n'appartient pas a votre entreprise.");
        }
    }

    private void valider(OffreRequest request) {
        if (request == null || request.titre() == null || request.titre().isBlank()) {
            throw new IllegalArgumentException("Le titre est obligatoire.");
        }
        if (request.titre().trim().length() > 150) {
            throw new IllegalArgumentException("Le titre ne doit pas depasser 150 caracteres.");
        }
    }

    private String description(OffreRequest request) {
        return request.description() == null ? "" : request.description().trim();
    }
}
