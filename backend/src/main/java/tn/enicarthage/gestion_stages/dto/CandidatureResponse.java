package tn.enicarthage.gestion_stages.dto;

import java.time.LocalDateTime;

public record CandidatureResponse(int id, LocalDateTime dateCandidature, String lettreMotivation, String statut,
                                  OffreResponse offre, EtudiantResponse etudiant) {
}
