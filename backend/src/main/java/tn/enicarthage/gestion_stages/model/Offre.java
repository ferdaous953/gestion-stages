package tn.enicarthage.gestion_stages.model;

import java.time.LocalDateTime;

public class Offre {

    private int idOffre;
    private String titre;
    private String description;
    private LocalDateTime createdAt;
    // Entreprise qui publie l'offre (association « publie » 1 -> 0..*)
    private Entreprise entreprise;

    public int getIdOffre() { return idOffre; }
    public void setIdOffre(int idOffre) { this.idOffre = idOffre; }

    public String getTitre() { return titre; }
    public void setTitre(String titre) { this.titre = titre; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public Entreprise getEntreprise() { return entreprise; }
    public void setEntreprise(Entreprise entreprise) { this.entreprise = entreprise; }
}
