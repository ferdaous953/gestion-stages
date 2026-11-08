package tn.enicarthage.gestion_stages.dao;

import tn.enicarthage.gestion_stages.config.DatabaseConnection;
import tn.enicarthage.gestion_stages.model.Entreprise;
import tn.enicarthage.gestion_stages.model.Offre;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

public class OffreDao {

    // Colonnes d'une offre + son entreprise (reutilisees par CandidatureDao)
    static final String COLONNES =
            "o.id AS o_id, o.titre, o.description, o.created_at AS o_created_at, "
            + "en.id AS en_id, en.utilisateur_id AS en_uid, en.nom_entreprise, en.secteur, en.adresse";

    static final String JOINTURE = "FROM offre o JOIN entreprise en ON en.id = o.entreprise_id ";

    private static final String SELECT = "SELECT " + COLONNES + " " + JOINTURE;

    static Offre mapper(ResultSet rs) throws SQLException {
        Entreprise en = new Entreprise();
        en.setIdEntreprise(rs.getInt("en_id"));
        en.setId(rs.getInt("en_uid"));
        en.setNomEntreprise(rs.getString("nom_entreprise"));
        en.setSecteur(rs.getString("secteur"));
        en.setAdresse(rs.getString("adresse"));

        Offre o = new Offre();
        o.setIdOffre(rs.getInt("o_id"));
        o.setTitre(rs.getString("titre"));
        o.setDescription(rs.getString("description"));
        o.setCreatedAt(rs.getTimestamp("o_created_at").toLocalDateTime());
        o.setEntreprise(en);
        return o;
    }

    private List<Offre> lister(String sql, Integer parametre) {
        List<Offre> liste = new ArrayList<>();
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql)) {
            if (parametre != null) {
                ps.setInt(1, parametre);
            }
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    liste.add(mapper(rs));
                }
            }
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
        return liste;
    }

    // Les plus recentes en premier
    public List<Offre> trouverToutes() {
        return lister(SELECT + "ORDER BY o.created_at DESC, o.id DESC", null);
    }

    public List<Offre> trouverParEntreprise(int idEntreprise) {
        return lister(SELECT + "WHERE en.id = ? ORDER BY o.created_at DESC, o.id DESC", idEntreprise);
    }

    public Offre trouverParId(int idOffre) {
        List<Offre> resultat = lister(SELECT + "WHERE o.id = ?", idOffre);
        return resultat.isEmpty() ? null : resultat.get(0);
    }

    public int inserer(int idEntreprise, String titre, String description) {
        String sql = "INSERT INTO offre (entreprise_id, titre, description) VALUES (?, ?, ?)";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            ps.setInt(1, idEntreprise);
            ps.setString(2, titre);
            ps.setString(3, description);
            ps.executeUpdate();
            try (ResultSet cles = ps.getGeneratedKeys()) {
                cles.next();
                return cles.getInt(1);
            }
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
    }

    public void modifier(int idOffre, String titre, String description) {
        String sql = "UPDATE offre SET titre = ?, description = ? WHERE id = ?";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql)) {
            ps.setString(1, titre);
            ps.setString(2, description);
            ps.setInt(3, idOffre);
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
    }

    // Les candidatures liees sont supprimees par ON DELETE CASCADE
    public void supprimer(int idOffre) {
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement("DELETE FROM offre WHERE id = ?")) {
            ps.setInt(1, idOffre);
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
    }
}
