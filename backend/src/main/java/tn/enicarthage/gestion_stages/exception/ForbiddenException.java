package tn.enicarthage.gestion_stages.exception;

// 403 : connecte, mais pas le droit (mauvais role ou ressource d'un autre compte)
public class ForbiddenException extends RuntimeException {
    public ForbiddenException(String message) {
        super(message);
    }
}
