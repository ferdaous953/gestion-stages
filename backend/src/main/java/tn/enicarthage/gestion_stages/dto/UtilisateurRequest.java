package tn.enicarthage.gestion_stages.dto;

// Champs communs + champs du profil (optionnels) :
// ETUDIANT   -> filiere, niveau, cv
// ENTREPRISE -> nomEntreprise, secteur, adresse
public record UtilisateurRequest(String nom, String email, String motDePasse, String role,
                                 String filiere, String niveau, String cv,
                                 String nomEntreprise, String secteur, String adresse) {
}
