package tn.enicarthage.gestion_stages.service;

import tn.enicarthage.gestion_stages.dao.EntrepriseDao;
import tn.enicarthage.gestion_stages.dao.EtudiantDao;
import tn.enicarthage.gestion_stages.dao.UtilisateurDao;
import tn.enicarthage.gestion_stages.dto.ProfilRequest;
import tn.enicarthage.gestion_stages.exception.ForbiddenException;
import tn.enicarthage.gestion_stages.exception.ResourceNotFoundException;
import tn.enicarthage.gestion_stages.model.Entreprise;
import tn.enicarthage.gestion_stages.model.Etudiant;
import tn.enicarthage.gestion_stages.model.Utilisateur;

public class ProfilService {

    private final UtilisateurDao utilisateurDao = new UtilisateurDao();
    private final EtudiantDao etudiantDao = new EtudiantDao();
    private final EntrepriseDao entrepriseDao = new EntrepriseDao();

    // Etudiant correspondant a l'utilisateur connecte (403 si ce n'est pas un etudiant).
    // La ligne etudiant est creee a l'inscription (UtilisateurService.creer).
    public Etudiant etudiant(Utilisateur u) {
        if (!"ETUDIANT".equals(u.getRole())) {
            throw new ForbiddenException("Action reservee aux etudiants.");
        }
        Etudiant e = etudiantDao.trouverParUtilisateur(u.getId());
        if (e == null) {
            throw new ResourceNotFoundException("Profil etudiant introuvable.");
        }
        return e;
    }

    // Entreprise correspondant a l'utilisateur connecte (403 si ce n'est pas une entreprise)
    public Entreprise entreprise(Utilisateur u) {
        if (!"ENTREPRISE".equals(u.getRole())) {
            throw new ForbiddenException("Action reservee aux entreprises.");
        }
        Entreprise e = entrepriseDao.trouverParUtilisateur(u.getId());
        if (e == null) {
            throw new ResourceNotFoundException("Profil entreprise introuvable.");
        }
        return e;
    }

    // Retourne un Etudiant ou une Entreprise selon le role
    public Utilisateur obtenir(Utilisateur u) {
        return "ETUDIANT".equals(u.getRole()) ? etudiant(u) : entreprise(u);
    }

    public Utilisateur modifier(Utilisateur u, ProfilRequest request) {
        if (request == null || request.nom() == null || request.nom().isBlank()) {
            throw new IllegalArgumentException("Le nom est obligatoire.");
        }
        u.setNom(request.nom().trim());
        utilisateurDao.modifier(u);

        if ("ETUDIANT".equals(u.getRole())) {
            Etudiant e = etudiant(u);
            e.setFiliere(texte(request.filiere()));
            e.setNiveau(texte(request.niveau()));
            e.setCv(texte(request.cv()));
            etudiantDao.modifier(e);
        } else {
            Entreprise e = entreprise(u);
            String nomEntreprise = texte(request.nomEntreprise());
            e.setNomEntreprise(nomEntreprise == null ? u.getNom() : nomEntreprise);
            e.setSecteur(texte(request.secteur()));
            e.setAdresse(texte(request.adresse()));
            entrepriseDao.modifier(e);
        }
        return obtenir(u);
    }

    private static String texte(String valeur) {
        return valeur == null || valeur.isBlank() ? null : valeur.trim();
    }
}
