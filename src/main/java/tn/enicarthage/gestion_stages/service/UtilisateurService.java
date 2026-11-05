package tn.enicarthage.gestion_stages.service;

import tn.enicarthage.gestion_stages.dao.UtilisateurDao;
import tn.enicarthage.gestion_stages.dto.UtilisateurRequest;
import tn.enicarthage.gestion_stages.exception.ResourceNotFoundException;
import tn.enicarthage.gestion_stages.model.Utilisateur;
import tn.enicarthage.gestion_stages.util.MotDePasseUtil;

import java.util.List;

public class UtilisateurService {

    private final UtilisateurDao dao = new UtilisateurDao();

    public List<Utilisateur> lister() {
        return dao.trouverTous();
    }

    public Utilisateur obtenir(int id) {
        return dao.trouverParId(id)
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur introuvable : " + id));
    }

    public Utilisateur creer(UtilisateurRequest request) {
        valider(request, true);
        Utilisateur u = new Utilisateur();
        u.setNom(request.nom().trim());
        u.setEmail(request.email().trim());
        u.setMotDePasse(MotDePasseUtil.hacher(request.motDePasse()));
        u.setRole(request.role().trim().toUpperCase());
        int id = dao.inserer(u);
        return obtenir(id);
    }

    public Utilisateur modifier(int id, UtilisateurRequest request) {
        Utilisateur existant = obtenir(id);
        valider(request, false);
        existant.setNom(request.nom().trim());
        existant.setEmail(request.email().trim());
        existant.setRole(request.role().trim().toUpperCase());
        if (request.motDePasse() != null && !request.motDePasse().isBlank()) {
            existant.setMotDePasse(MotDePasseUtil.hacher(request.motDePasse()));
        }
        dao.modifier(existant);
        return obtenir(id);
    }

    public void supprimer(int id) {
        obtenir(id);
        dao.supprimer(id);
    }

    // Verifie les donnees recues (le mot de passe n'est obligatoire qu'a la creation)
    private void valider(UtilisateurRequest request, boolean creation) {
        if (request == null) {
            throw new IllegalArgumentException("Corps de la requete invalide.");
        }
        if (request.nom() == null || request.nom().isBlank()) {
            throw new IllegalArgumentException("Le nom est obligatoire.");
        }
        if (request.email() == null || !request.email().contains("@")) {
            throw new IllegalArgumentException("Email invalide.");
        }
        if (request.role() == null
                || !(request.role().trim().equalsIgnoreCase("ETUDIANT")
                || request.role().trim().equalsIgnoreCase("ENTREPRISE"))) {
            throw new IllegalArgumentException("Role invalide : ETUDIANT ou ENTREPRISE.");
        }
        if (creation && (request.motDePasse() == null || request.motDePasse().length() < 4)) {
            throw new IllegalArgumentException("Mot de passe obligatoire (4 caracteres minimum).");
        }
    }
}