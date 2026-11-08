package tn.enicarthage.gestion_stages.dao;

import tn.enicarthage.gestion_stages.config.DatabaseConnection;
import tn.enicarthage.gestion_stages.model.Etudiant;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

public class EtudiantDao {

    private static final String SELECT =
            "SELECT e.id AS et_id, e.filiere, e.niveau, e.cv, "
            + "u.id, u.nom, u.email, u.mot_de_passe, u.role, u.created_at, u.updated_at "
            + "FROM etudiant e JOIN utilisateur u ON u.id = e.utilisateur_id ";

    private Etudiant mapper(ResultSet rs) throws SQLException {
        Etudiant e = new Etudiant();
        e.setIdEtudiant(rs.getInt("et_id"));
        e.setFiliere(rs.getString("filiere"));
        e.setNiveau(rs.getString("niveau"));
        e.setCv(rs.getString("cv"));
        e.setId(rs.getInt("id"));
        e.setNom(rs.getString("nom"));
        e.setEmail(rs.getString("email"));
        e.setMotDePasse(rs.getString("mot_de_passe"));
        e.setRole(rs.getString("role"));
        e.setCreatedAt(rs.getTimestamp("created_at").toLocalDateTime());
        e.setUpdatedAt(rs.getTimestamp("updated_at").toLocalDateTime());
        return e;
    }

    // Profil etudiant d'un utilisateur (null s'il n'existe pas encore)
    public Etudiant trouverParUtilisateur(int utilisateurId) {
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

    public void inserer(int utilisateurId, String filiere, String niveau, String cv) {
        String sql = "INSERT INTO etudiant (utilisateur_id, filiere, niveau, cv) VALUES (?, ?, ?, ?)";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql)) {
            ps.setInt(1, utilisateurId);
            ps.setString(2, filiere);
            ps.setString(3, niveau);
            ps.setString(4, cv);
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
    }

    public void modifier(Etudiant e) {
        String sql = "UPDATE etudiant SET filiere = ?, niveau = ?, cv = ? WHERE id = ?";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql)) {
            ps.setString(1, e.getFiliere());
            ps.setString(2, e.getNiveau());
            ps.setString(3, e.getCv());
            ps.setInt(4, e.getIdEtudiant());
            ps.executeUpdate();
        } catch (SQLException ex) {
            throw new RuntimeException("Erreur base de donnees : " + ex.getMessage(), ex);
        }
    }
}
