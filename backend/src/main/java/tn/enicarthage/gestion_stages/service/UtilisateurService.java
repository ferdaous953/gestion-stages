package tn.enicarthage.gestion_stages.service;

import tn.enicarthage.gestion_stages.dao.EntrepriseDao;
import tn.enicarthage.gestion_stages.dao.EtudiantDao;
import tn.enicarthage.gestion_stages.dao.UtilisateurDao;
import tn.enicarthage.gestion_stages.dto.UtilisateurRequest;
import tn.enicarthage.gestion_stages.exception.ForbiddenException;
import tn.enicarthage.gestion_stages.exception.ResourceNotFoundException;
import tn.enicarthage.gestion_stages.model.Utilisateur;

import java.util.List;

public class UtilisateurService {

    private final UtilisateurDao dao = new UtilisateurDao();
    private final EtudiantDao etudiantDao = new EtudiantDao();
    private final EntrepriseDao entrepriseDao = new EntrepriseDao();

    public List<Utilisateur> lister() {
        return dao.trouverTous();
    }

    public Utilisateur obtenir(int id) {
        Utilisateur u = dao.trouverParId(id);
        if (u == null) {
            throw new ResourceNotFoundException("Utilisateur introuvable : " + id);
        }
        return u;
    }

    public Utilisateur creer(UtilisateurRequest request) {
        valider(request, true);
        Utilisateur u = new Utilisateur();
        u.setNom(request.nom().trim());
        u.setEmail(request.email().trim());
        u.setMotDePasse(HachageMotDePasse.hacher(request.motDePasse()));
        u.setRole(request.role().trim().toUpperCase());
        int id = dao.inserer(u);
        // Cree la ligne etudiant / entreprise associee (heritage du diagramme de classes)
        if ("ETUDIANT".equals(u.getRole())) {
            etudiantDao.inserer(id, texte(request.filiere()), texte(request.niveau()), texte(request.cv()));
        } else {
            String nomEntreprise = texte(request.nomEntreprise());
            entrepriseDao.inserer(id, nomEntreprise == null ? u.getNom() : nomEntreprise,
                    texte(request.secteur()), texte(request.adresse()));
        }
        return obtenir(id);
    }

    // Chaine vide -> null
    private static String texte(String valeur) {
        return valeur == null || valeur.isBlank() ? null : valeur.trim();
    }

    // Un utilisateur ne peut modifier que son propre compte (pas d'acteur administrateur dans le diagramme)
    public Utilisateur modifier(Utilisateur courant, int id, UtilisateurRequest request) {
        verifierProprietaire(courant, id);
        Utilisateur existant = obtenir(id);
        valider(request, false);
        // Le role determine la ligne etudiant / entreprise associee : il ne peut pas changer
        if (!existant.getRole().equalsIgnoreCase(request.role().trim())) {
            throw new IllegalArgumentException("Le role d'un compte ne peut pas etre modifie.");
        }
        existant.setNom(request.nom().trim());
        existant.setEmail(request.email().trim());
        if (request.motDePasse() != null && !request.motDePasse().isBlank()) {
            if (request.motDePasse().length() < 4) {
                throw new IllegalArgumentException("Mot de passe : 4 caracteres minimum.");
            }
            existant.setMotDePasse(HachageMotDePasse.hacher(request.motDePasse()));
        }
        dao.modifier(existant);
        return obtenir(id);
    }

    public void supprimer(Utilisateur courant, int id) {
        verifierProprietaire(courant, id);
        obtenir(id);
        dao.supprimer(id);
    }

    private void verifierProprietaire(Utilisateur courant, int id) {
        if (courant.getId() != id) {
            throw new ForbiddenException("Vous ne pouvez modifier ou supprimer que votre propre compte.");
        }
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