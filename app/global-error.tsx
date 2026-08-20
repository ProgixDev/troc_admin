"use client";

/** Last-resort boundary: replaces the root layout, so it ships its own markup. */
export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="fr">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#fff",
          fontFamily: "system-ui, sans-serif",
          color: "#0C1A30",
          padding: 24,
        }}
      >
        <div style={{ maxWidth: 440, textAlign: "center" }}>
          <h1 style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.02em" }}>
            L&apos;administration n&apos;a pas pu démarrer
          </h1>
          <p style={{ marginTop: 8, fontSize: 13, lineHeight: 1.6, color: "#6A7485" }}>
            {error.message || "Erreur inattendue."}
          </p>
          <button
            onClick={reset}
            style={{
              marginTop: 20,
              height: 40,
              padding: "0 20px",
              borderRadius: 12,
              border: "none",
              background: "#173B72",
              color: "#fff",
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            Réessayer
          </button>
        </div>
      </body>
    </html>
  );
}
