package tn.enicarthage.gestion_stages.dto;

import java.time.LocalDateTime;

// Gson n'ecrit pas les champs null : un etudiant n'a pas nomEntreprise/secteur/adresse et inversement
public record ProfilResponse(int id, String nom, String email, String role, LocalDateTime createdAt,
                             String filiere, String niveau, String cv,
                             String nomEntreprise, String secteur, String adresse) {
}
