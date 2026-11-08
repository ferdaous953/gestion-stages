package tn.enicarthage.gestion_stages.dao;

import tn.enicarthage.gestion_stages.config.DatabaseConnection;
import tn.enicarthage.gestion_stages.model.Entreprise;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

public class EntrepriseDao {

    private static final String SELECT =
            "SELECT en.id AS en_id, en.nom_entreprise, en.secteur, en.adresse, "
            + "u.id, u.nom, u.email, u.mot_de_passe, u.role, u.created_at, u.updated_at "
            + "FROM entreprise en JOIN utilisateur u ON u.id = en.utilisateur_id ";

    private Entreprise mapper(ResultSet rs) throws SQLException {
        Entreprise e = new Entreprise();
        e.setIdEntreprise(rs.getInt("en_id"));
        e.setNomEntreprise(rs.getString("nom_entreprise"));
        e.setSecteur(rs.getString("secteur"));
        e.setAdresse(rs.getString("adresse"));
        e.setId(rs.getInt("id"));
        e.setNom(rs.getString("nom"));
        e.setEmail(rs.getString("email"));
        e.setMotDePasse(rs.getString("mot_de_passe"));
        e.setRole(rs.getString("role"));
        e.setCreatedAt(rs.getTimestamp("created_at").toLocalDateTime());
        e.setUpdatedAt(rs.getTimestamp("updated_at").toLocalDateTime());
        return e;
    }

    // Profil entreprise d'un utilisateur (null s'il n'existe pas encore)
    public Entreprise trouverParUtilisateur(int utilisateurId) {
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(SELECT + "WHERE u.id = ?")) {
            ps.setInt(1, utilisateurId);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next() ? mapper(rs) : null;
            }
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
    }

    public void inserer(int utilisateurId, String nomEntreprise, String secteur, String adresse) {
        String sql = "INSERT INTO entreprise (utilisateur_id, nom_entreprise, secteur, adresse) VALUES (?, ?, ?, ?)";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql)) {
            ps.setInt(1, utilisateurId);
            ps.setString(2, nomEntreprise);
            ps.setString(3, secteur);
            ps.setString(4, adresse);
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
    }

    public void modifier(Entreprise e) {
        String sql = "UPDATE entreprise SET nom_entreprise = ?, secteur = ?, adresse = ? WHERE id = ?";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql)) {
            ps.setString(1, e.getNomEntreprise());
            ps.setString(2, e.getSecteur());
            ps.setString(3, e.getAdresse());
            ps.setInt(4, e.getIdEntreprise());
            ps.executeUpdate();
        } catch (SQLException ex) {
            throw new RuntimeException("Erreur base de donnees : " + ex.getMessage(), ex);
        }
    }
}
