package tn.enicarthage.gestion_stages.dto;

import java.time.LocalDateTime;

public record OffreResponse(int idOffre, String titre, String description, LocalDateTime createdAt,
                            EntrepriseResponse entreprise) {
}
