package tn.enicarthage.gestion_stages.dao;

import tn.enicarthage.gestion_stages.config.DatabaseConnection;
import tn.enicarthage.gestion_stages.model.Offre;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.SQLIntegrityConstraintViolationException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

public class OffreDao {

    // Transforme une ligne SQL en objet Offre
    private Offre mapper(ResultSet rs) throws SQLException {
        return new Offre(
                rs.getInt("id"),
                rs.getInt("entreprise_id"),
                rs.getString("titre"),
                rs.getString("description"),
                rs.getTimestamp("created_at").toLocalDateTime(),
                rs.getTimestamp("updated_at").toLocalDateTime());
    }

    public List<Offre> trouverTous() {
        String sql = "SELECT * FROM offre ORDER BY id";
        List<Offre> liste = new ArrayList<>();
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql);
             ResultSet rs = ps.executeQuery()) {
            while (rs.next()) {
                liste.add(mapper(rs));
            }
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
        return liste;
    }

    public Optional<Offre> trouverParId(int id) {
        String sql = "SELECT * FROM offre WHERE id = ?";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql)) {
            ps.setInt(1, id);
            try (ResultSet rs = ps.executeQuery()) {
                if (rs.next()) {
                    return Optional.of(mapper(rs));
                }
            }
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
        return Optional.empty();
    }

    // Insere une offre et retourne l'id genere par MySQL
    public int inserer(Offre o) {
        String sql = "INSERT INTO offre (entreprise_id, titre, description) VALUES (?, ?, ?)";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            ps.setInt(1, o.getEntrepriseId());
            ps.setString(2, o.getTitre());
            ps.setString(3, o.getDescription());
            ps.executeUpdate();
            try (ResultSet cles = ps.getGeneratedKeys()) {
                cles.next();
                return cles.getInt(1);
            }
        } catch (SQLIntegrityConstraintViolationException e) {
            throw new IllegalArgumentException("Entreprise introuvable : " + o.getEntrepriseId());
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
    }

    public boolean modifier(Offre o) {
        String sql = "UPDATE offre SET entreprise_id = ?, titre = ?, description = ? WHERE id = ?";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql)) {
            ps.setInt(1, o.getEntrepriseId());
            ps.setString(2, o.getTitre());
            ps.setString(3, o.getDescription());
            ps.setInt(4, o.getId());
            return ps.executeUpdate() > 0;
        } catch (SQLIntegrityConstraintViolationException e) {
            throw new IllegalArgumentException("Entreprise introuvable : " + o.getEntrepriseId());
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
    }

    public boolean supprimer(int id) {
        String sql = "DELETE FROM offre WHERE id = ?";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql)) {
            ps.setInt(1, id);
            return ps.executeUpdate() > 0;
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
    }
}