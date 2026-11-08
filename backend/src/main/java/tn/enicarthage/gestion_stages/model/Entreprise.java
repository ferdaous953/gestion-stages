package tn.enicarthage.gestion_stages.model;

// Entreprise herite d'Utilisateur (diagramme de classes)
// idEntreprise = cle de la table entreprise ; getId() = cle de la table utilisateur
public class Entreprise extends Utilisateur {

    private int idEntreprise;
    private String nomEntreprise;
    private String secteur;
    private String adresse;

    public int getIdEntreprise() { return idEntreprise; }
    public void setIdEntreprise(int idEntreprise) { this.idEntreprise = idEntreprise; }

    public String getNomEntreprise() { return nomEntreprise; }
    public void setNomEntreprise(String nomEntreprise) { this.nomEntreprise = nomEntreprise; }

    public String getSecteur() { return secteur; }
    public void setSecteur(String secteur) { this.secteur = secteur; }

    public String getAdresse() { return adresse; }
    public void setAdresse(String adresse) { this.adresse = adresse; }
}
