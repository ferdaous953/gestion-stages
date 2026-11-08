package tn.enicarthage.gestion_stages.model;

// Valeurs identiques a l'ENUM de la colonne candidature.statut
public enum Statut {
    EN_ATTENTE,
    ACCEPTE,
    REFUSE;

    public static Statut depuis(String valeur) {
        if (valeur == null) {
            throw new IllegalArgumentException("Statut obligatoire : EN_ATTENTE, ACCEPTE ou REFUSE.");
        }
        try {
            return Statut.valueOf(valeur.trim().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Statut invalide : EN_ATTENTE, ACCEPTE ou REFUSE.");
        }
    }
}
