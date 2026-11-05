package tn.enicarthage.gestion_stages.dto;

import java.time.LocalDateTime;

public record OffreResponse(int id, int entrepriseId, String titre, String description,
                            LocalDateTime createdAt) {
}