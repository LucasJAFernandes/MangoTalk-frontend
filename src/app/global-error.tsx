"use client";

export default function GlobalErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
    return (
        <html lang="pt">
            <body>
                <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, fontFamily: "sans-serif" }}>
                    <div style={{ maxWidth: 420, textAlign: "center" }}>
                        <h1>Ocorreu um erro</h1>
                        <p>Não foi possível iniciar a aplicação.</p>
                        <button type="button" onClick={reset}>Tentar novamente</button>
                    </div>
                </main>
            </body>
        </html>
    );
}