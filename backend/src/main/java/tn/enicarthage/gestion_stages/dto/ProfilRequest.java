package tn.enicarthage.gestion_stages.dto;

// Les champs non concernes par le role sont ignores
public record ProfilRequest(String nom, String filiere, String niveau, String cv,
                            String nomEntreprise, String secteur, String adresse) {
}
