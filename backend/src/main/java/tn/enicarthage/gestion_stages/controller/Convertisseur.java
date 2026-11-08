package tn.enicarthage.gestion_stages.controller;

import tn.enicarthage.gestion_stages.dto.CandidatureResponse;
import tn.enicarthage.gestion_stages.dto.EntrepriseResponse;
import tn.enicarthage.gestion_stages.dto.EtudiantResponse;
import tn.enicarthage.gestion_stages.dto.OffreResponse;
import tn.enicarthage.gestion_stages.dto.ProfilResponse;
import tn.enicarthage.gestion_stages.model.Candidature;
import tn.enicarthage.gestion_stages.model.Entreprise;
import tn.enicarthage.gestion_stages.model.Etudiant;
import tn.enicarthage.gestion_stages.model.Offre;
import tn.enicarthage.gestion_stages.model.Utilisateur;

// Conversion model -> DTO de reponse (jamais de mot de passe dans le JSON)
final class Convertisseur {

    private Convertisseur() {
    }

    static EntrepriseResponse entreprise(Entreprise e) {
        return new EntrepriseResponse(e.getIdEntreprise(), e.getNomEntreprise(), e.getSecteur(), e.getAdresse());
    }

    static EtudiantResponse etudiant(Etudiant e) {
        return new EtudiantResponse(e.getIdEtudiant(), e.getNom(), e.getEmail(), e.getFiliere(), e.getNiveau(), e.getCv());
    }

    static OffreResponse offre(Offre o) {
        return new OffreResponse(o.getIdOffre(), o.getTitre(), o.getDescription(), o.getCreatedAt(),
                entreprise(o.getEntreprise()));
    }

    static CandidatureResponse candidature(Candidature c) {
        return new CandidatureResponse(c.getId(), c.getDateCandidature(), c.getLettreMotivation(),
                c.getStatut().name(), offre(c.getOffre()), etudiant(c.getEtudiant()));
    }

    static ProfilResponse profil(Utilisateur u) {
        if (u instanceof Etudiant e) {
            return new ProfilResponse(e.getId(), e.getNom(), e.getEmail(), e.getRole(), e.getCreatedAt(),
                    e.getFiliere(), e.getNiveau(), e.getCv(), null, null, null);
        }
        Entreprise e = (Entreprise) u;
        return new ProfilResponse(e.getId(), e.getNom(), e.getEmail(), e.getRole(), e.getCreatedAt(),
                null, null, null, e.getNomEntreprise(), e.getSecteur(), e.getAdresse());
    }
}
