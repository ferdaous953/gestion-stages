package tn.enicarthage.gestion_stages.dao;

import tn.enicarthage.gestion_stages.config.DatabaseConnection;
import tn.enicarthage.gestion_stages.model.Candidature;
import tn.enicarthage.gestion_stages.model.Etudiant;
import tn.enicarthage.gestion_stages.model.Statut;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

public class CandidatureDao {

    // Candidature + offre + entreprise + etudiant (+ son utilisateur) en une seule requete
    private static final String SELECT =
            "SELECT c.id AS c_id, c.date_candidature, c.lettre_motivation, c.statut, "
            + OffreDao.COLONNES + ", "
            + "et.id AS et_id, et.filiere, et.niveau, et.cv, u.id AS u_id, u.nom AS u_nom, u.email AS u_email "
            + "FROM candidature c "
            + "JOIN offre o ON o.id = c.offre_id "
            + "JOIN entreprise en ON en.id = o.entreprise_id "
            + "JOIN etudiant et ON et.id = c.etudiant_id "
            + "JOIN utilisateur u ON u.id = et.utilisateur_id ";

    private static final String TRI = " ORDER BY c.date_candidature DESC, c.id DESC";

    private Candidature mapper(ResultSet rs) throws SQLException {
        Etudiant et = new Etudiant();
        et.setIdEtudiant(rs.getInt("et_id"));
        et.setFiliere(rs.getString("filiere"));
        et.setNiveau(rs.getString("niveau"));
        et.setCv(rs.getString("cv"));
        et.setId(rs.getInt("u_id"));
        et.setNom(rs.getString("u_nom"));
        et.setEmail(rs.getString("u_email"));

        Candidature c = new Candidature();
        c.setId(rs.getInt("c_id"));
        c.setDateCandidature(rs.getTimestamp("date_candidature").toLocalDateTime());
        c.setLettreMotivation(rs.getString("lettre_motivation"));
        c.setStatut(Statut.valueOf(rs.getString("statut")));
        c.setOffre(OffreDao.mapper(rs));
        c.setEtudiant(et);
        return c;
    }

    private List<Candidature> lister(String sql, int parametre) {
        List<Candidature> liste = new ArrayList<>();
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql)) {
            ps.setInt(1, parametre);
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

    // Suivre les candidatures (etudiant)
    public List<Candidature> trouverParEtudiant(int idEtudiant) {
        return lister(SELECT + "WHERE et.id = ?" + TRI, idEtudiant);
    }

    // Gerer les candidatures (entreprise) : toutes celles recues sur ses offres
    public List<Candidature> trouverParEntreprise(int idEntreprise) {
        return lister(SELECT + "WHERE en.id = ?" + TRI, idEntreprise);
    }

    public Candidature trouverParId(int id) {
        List<Candidature> resultat = lister(SELECT + "WHERE c.id = ?", id);
        return resultat.isEmpty() ? null : resultat.get(0);
    }

    public boolean existe(int idEtudiant, int idOffre) {
        String sql = "SELECT 1 FROM candidature WHERE etudiant_id = ? AND offre_id = ?";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql)) {
            ps.setInt(1, idEtudiant);
            ps.setInt(2, idOffre);
            try (ResultSet rs = ps.executeQuery()) {
                return rs.next();
            }
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
    }

    // Le statut prend la valeur par defaut de la table : EN_ATTENTE
    public int inserer(int idEtudiant, int idOffre, String lettreMotivation) {
        String sql = "INSERT INTO candidature (etudiant_id, offre_id, lettre_motivation) VALUES (?, ?, ?)";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            ps.setInt(1, idEtudiant);
            ps.setInt(2, idOffre);
            ps.setString(3, lettreMotivation);
            ps.executeUpdate();
            try (ResultSet cles = ps.getGeneratedKeys()) {
                cles.next();
                return cles.getInt(1);
            }
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
    }

    public void modifierStatut(int id, Statut statut) {
        String sql = "UPDATE candidature SET statut = ? WHERE id = ?";
        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement ps = connection.prepareStatement(sql)) {
            ps.setString(1, statut.name());
            ps.setInt(2, id);
            ps.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException("Erreur base de donnees : " + e.getMessage(), e);
        }
    }
}
