package tn.enicarthage.gestion_stages.dto;

import java.time.LocalDateTime;

public record UtilisateurResponse(int id, String nom, String email, String role,
                                  LocalDateTime createdAt) {
}
