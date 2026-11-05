package tn.enicarthage.gestion_stages.service;

import tn.enicarthage.gestion_stages.dao.OffreDao;
import tn.enicarthage.gestion_stages.dto.OffreRequest;
import tn.enicarthage.gestion_stages.exception.ResourceNotFoundException;
import tn.enicarthage.gestion_stages.model.Offre;

import java.util.List;

public class OffreService {

    private final OffreDao dao = new OffreDao();

    public List<Offre> lister() {
        return dao.trouverTous();
    }

    public Offre obtenir(int id) {
        return dao.trouverParId(id)
                .orElseThrow(() -> new ResourceNotFoundException("Offre introuvable : " + id));
    }

    public Offre creer(OffreRequest request) {
        valider(request);
        Offre o = new Offre();
        o.setEntrepriseId(request.entrepriseId());
        o.setTitre(request.titre().trim());
        o.setDescription(request.description());
        int id = dao.inserer(o);
        return obtenir(id);
    }

    public Offre modifier(int id, OffreRequest request) {
        Offre existante = obtenir(id);
        valider(request);
        existante.setEntrepriseId(request.entrepriseId());
        existante.setTitre(request.titre().trim());
        existante.setDescription(request.description());
        dao.modifier(existante);
        return obtenir(id);
    }

    public void supprimer(int id) {
        obtenir(id);
        dao.supprimer(id);
    }

    // Verifie les donnees recues
    private void valider(OffreRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Corps de la requete invalide.");
        }
        if (request.titre() == null || request.titre().isBlank()) {
            throw new IllegalArgumentException("Le titre est obligatoire.");
        }
        if (request.entrepriseId() <= 0) {
            throw new IllegalArgumentException("entrepriseId est obligatoire.");
        }
    }
}