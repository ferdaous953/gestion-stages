package tn.enicarthage.gestion_stages.util;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.util.Base64;

public final class MotDePasseUtil {

    private static final SecureRandom RANDOM = new SecureRandom();

    private MotDePasseUtil() {
    }

    // Retourne "sel:hash" (le sel est aleatoire, donc le resultat change a chaque appel)
    public static String hacher(String motDePasse) {
        byte[] sel = new byte[16];
        RANDOM.nextBytes(sel);
        return Base64.getEncoder().encodeToString(sel) + ":" + calculer(motDePasse, sel);
    }

    // Compare un mot de passe saisi avec la valeur stockee en base
    public static boolean verifier(String motDePasse, String stocke) {
        if (motDePasse == null || stocke == null) {
            return false;
        }
        String[] parties = stocke.split(":");
        if (parties.length != 2) {
            return false;
        }
        byte[] sel = Base64.getDecoder().decode(parties[0]);
        String attendu = calculer(motDePasse, sel);
        return MessageDigest.isEqual(
                attendu.getBytes(StandardCharsets.UTF_8),
                parties[1].getBytes(StandardCharsets.UTF_8));
    }

    private static String calculer(String motDePasse, byte[] sel) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            digest.update(sel);
            byte[] hash = digest.digest(motDePasse.getBytes(StandardCharsets.UTF_8));
            return Base64.getEncoder().encodeToString(hash);
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("Algorithme de hachage indisponible", e);
        }
    }
}