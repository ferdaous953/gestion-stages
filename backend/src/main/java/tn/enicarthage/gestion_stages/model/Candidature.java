package tn.enicarthage.gestion_stages.model;

import java.time.LocalDateTime;

public class Candidature {

    private int id;
    private LocalDateTime dateCandidature;
    private String lettreMotivation;
    private Statut statut;
    // Associations « effectue » (Etudiant 1 -> 0..*) et « recoit » (Offre 1 -> 0..*)
    private Etudiant etudiant;
    private Offre offre;

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public LocalDateTime getDateCandidature() { return dateCandidature; }
    public void setDateCandidature(LocalDateTime dateCandidature) { this.dateCandidature = dateCandidature; }

    public String getLettreMotivation() { return lettreMotivation; }
    public void setLettreMotivation(String lettreMotivation) { this.lettreMotivation = lettreMotivation; }

    public Statut getStatut() { return statut; }
    public void setStatut(Statut statut) { this.statut = statut; }

    public Etudiant getEtudiant() { return etudiant; }
    public void setEtudiant(Etudiant etudiant) { this.etudiant = etudiant; }

    public Offre getOffre() { return offre; }
    public void setOffre(Offre offre) { this.offre = offre; }
}
