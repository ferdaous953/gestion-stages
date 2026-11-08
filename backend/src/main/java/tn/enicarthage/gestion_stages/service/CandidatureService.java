package tn.enicarthage.gestion_stages.service;

import tn.enicarthage.gestion_stages.dao.CandidatureDao;
import tn.enicarthage.gestion_stages.dto.CandidatureRequest;
import tn.enicarthage.gestion_stages.dto.StatutRequest;
import tn.enicarthage.gestion_stages.exception.ConflictException;
import tn.enicarthage.gestion_stages.exception.ForbiddenException;
import tn.enicarthage.gestion_stages.exception.ResourceNotFoundException;
import tn.enicarthage.gestion_stages.model.Candidature;
import tn.enicarthage.gestion_stages.model.Entreprise;
import tn.enicarthage.gestion_stages.model.Etudiant;
import tn.enicarthage.gestion_stages.model.Statut;
import tn.enicarthage.gestion_stages.model.Utilisateur;

import java.util.List;

public class CandidatureService {

    private final CandidatureDao dao = new CandidatureDao();
    private final OffreService offreService = new OffreService();
    private final ProfilService profilService = new ProfilService();

    // Etudiant : « Suivre les candidatures » / Entreprise : candidatures recues
    public List<Candidature> lister(Utilisateur u) {
        if ("ETUDIANT".equals(u.getRole())) {
            return dao.trouverParEtudiant(profilService.etudiant(u).getIdEtudiant());
        }
        return dao.trouverParEntreprise(profilService.entreprise(u).getIdEntreprise());
    }

    // « Postuler a une offre » : pre-condition = etudiant authentifie + offre existante
    // post-condition = candidature enregistree au statut EN_ATTENTE
    public Candidature postuler(Utilisateur u, CandidatureRequest request) {
        Etudiant etudiant = profilService.etudiant(u);
        if (request == null || request.offreId() == null) {
            throw new IllegalArgumentException("L'offre est obligatoire.");
        }
        if (request.lettreMotivation() == null || request.lettreMotivation().isBlank()) {
            throw new IllegalArgumentException("La lettre de motivation est obligatoire.");
        }
        int idOffre = offreService.obtenir(request.offreId()).getIdOffre(); // 404 si l'offre n'existe pas
        if (dao.existe(etudiant.getIdEtudiant(), idOffre)) {
            throw new ConflictException("Vous avez deja postule a cette offre.");
        }
        int id = dao.inserer(etudiant.getIdEtudiant(), idOffre, request.lettreMotivation().trim());
        return dao.trouverParId(id);
    }

    // « Gerer les candidatures » : seule l'entreprise qui a publie l'offre peut decider
    public Candidature changerStatut(Utilisateur u, int id, StatutRequest request) {
        Entreprise entreprise = profilService.entreprise(u);
        Statut statut = Statut.depuis(request == null ? null : request.statut());
        Candidature c = dao.trouverParId(id);
        if (c == null) {
            throw new ResourceNotFoundException("Candidature introuvable : " + id);
        }
        if (c.getOffre().getEntreprise().getIdEntreprise() != entreprise.getIdEntreprise()) {
            throw new ForbiddenException("Cette candidature ne concerne pas vos offres.");
        }
        dao.modifierStatut(id, statut);
        return dao.trouverParId(id);
    }
}
