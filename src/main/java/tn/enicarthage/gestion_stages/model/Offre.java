package tn.enicarthage.gestion_stages.model;

import java.time.LocalDateTime;

public class Offre {

    private int id;
    private int entrepriseId;
    private String titre;
    private String description;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public Offre() {
    }

    public Offre(int id, int entrepriseId, String titre, String description,
                 LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.entrepriseId = entrepriseId;
        this.titre = titre;
        this.description = description;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public int getEntrepriseId() { return entrepriseId; }
    public void setEntrepriseId(int entrepriseId) { this.entrepriseId = entrepriseId; }

    public String getTitre() { return titre; }
    public void setTitre(String titre) { this.titre = titre; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}