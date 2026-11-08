package tn.enicarthage.gestion_stages.model;

// Etudiant herite d'Utilisateur (diagramme de classes)
// idEtudiant = cle de la table etudiant ; getId() = cle de la table utilisateur
public class Etudiant extends Utilisateur {

    private int idEtudiant;
    private String filiere;
    private String niveau;
    private String cv;

    public int getIdEtudiant() { return idEtudiant; }
    public void setIdEtudiant(int idEtudiant) { this.idEtudiant = idEtudiant; }

    public String getFiliere() { return filiere; }
    public void setFiliere(String filiere) { this.filiere = filiere; }

    public String getNiveau() { return niveau; }
    public void setNiveau(String niveau) { this.niveau = niveau; }

    public String getCv() { return cv; }
    public void setCv(String cv) { this.cv = cv; }
}
