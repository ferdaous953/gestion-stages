package tn.enicarthage.gestion_stages.service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.util.Base64;

// Hachage des mots de passe : SHA-256 avec un sel aleatoire de 16 octets propre a chaque utilisateur.
// Valeur stockee en base : "sel:hash" (encodes en Base64). Le mot de passe en clair n'est jamais enregistre.
public final class HachageMotDePasse {

    private static final SecureRandom ALEA = new SecureRandom();
    private static final Base64.Encoder B64 = Base64.getEncoder();
    private static final Base64.Decoder B64_DECODE = Base64.getDecoder();

    private HachageMotDePasse() {
    }

    public static String hacher(String motDePasse) {
        byte[] sel = new byte[16];
        ALEA.nextBytes(sel);
        return B64.encodeToString(sel) + ":" + B64.encodeToString(sha256(sel, motDePasse));
    }

    // Recalcule le hash avec le sel stocke et compare (comparaison a temps constant)
    public static boolean verifier(String motDePasse, String stocke) {
        if (motDePasse == null || stocke == null || !stocke.contains(":")) {
            return false;
        }
        String[] parties = stocke.split(":", 2);
        try {
            byte[] sel = B64_DECODE.decode(parties[0]);
            byte[] attendu = B64_DECODE.decode(parties[1]);
            return MessageDigest.isEqual(sha256(sel, motDePasse), attendu);
        } catch (IllegalArgumentException e) {
            return false;
        }
    }

    private static byte[] sha256(byte[] sel, String motDePasse) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            md.update(sel);
            return md.digest(motDePasse.getBytes(StandardCharsets.UTF_8));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 indisponible", e);
        }
    }
}
