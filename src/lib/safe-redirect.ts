const INVALID_REDIRECT_CHARACTERS = /[\\:\u0000-\u001f\u007f]/;

export function getSafeRedirectPath(next: string | null | undefined): string {
    if (
        !next ||
        !next.startsWith("/") ||
        next.startsWith("//") ||
        INVALID_REDIRECT_CHARACTERS.test(next)
    ) {
        return "/dashboard";
    }

    return next;
}