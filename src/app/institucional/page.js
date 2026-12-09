import React from "react";
import Link from "next/link";
import NavbarACAJU from "@/components/Navbar";
import Footer from "@/components/Footer";
import InstitucionalList from "@/components/InstitucionalList";

async function getItensInstitucionais() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/institucional`, {
      cache: "no-store",
    });

    if (!res.ok) return [];

    const data = await res.json();
    return Array.isArray(data) ? data : data.itens || data.documentos || [];
  } catch {
    return [];
  }
}

export default async function InstitucionalPage() {
  const itens = await getItensInstitucionais();

  return (
    <div style={styles.container}>
      <NavbarACAJU />

      <section style={styles.heroSection}>
        <div style={styles.heroOverlay} />
        <div style={styles.heroTitleContainer}>
          <h1 style={styles.heroTitle}>Institucional</h1>
        </div>
      </section>

      <main style={styles.mainContent}>
        <header style={styles.introHeader}>
          <h2 style={styles.introTitle}>
            Conhecimento aberto para fortalecer a cultura caiçara e proteger o Rio Juqueriquerê.
          </h2>
          <p style={styles.introParagraph}>
            Reunimos trabalhos acadêmicos, livros, relatórios e documentos produzidos pela ACAJU e por parceiros. Este espaço registra nossa trajetória, dá transparência às ações e ajuda novas pesquisas sobre o território.
          </p>
          <div style={styles.introNote}>
            Os materiais disponíveis podem ser consultados livremente. Documentos ainda em digitalização podem ser solicitados diretamente à associação.
          </div>
        </header>

        <InstitucionalList itens={itens} />

        <div style={styles.ctaBox}>
          <p style={styles.ctaText}>
            Produziu uma pesquisa sobre o território ou possui um documento para compartilhar com a comunidade?
          </p>
          <Link href="/fale-conosco" style={styles.ctaButton}>
            Envie um material &rarr;
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

const styles = {
  container: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#f8f4ef",
    display: "flex",
    flexDirection: "column",
    color: "#3a3532",
  },
  heroSection: {
    position: "relative",
    width: "100%",
    height: "360px",
    backgroundImage: "url('/images/barcos-caicara.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: "105px",
    boxSizing: "border-box",
  },
  heroOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.25)",
    zIndex: 1,
  },
  heroTitleContainer: {
    position: "relative",
    zIndex: 2,
    backgroundColor: "#740405",
    padding: "16px 48px",
    borderRadius: "2px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  },
  heroTitle: {
    fontSize: "38px",
    fontWeight: "bold",
    color: "#ffffff",
    margin: 0,
    letterSpacing: "-0.5px",
    textAlign: "center",
  },
  mainContent: {
    width: "100%",
    maxWidth: "820px",
    margin: "0 auto",
    padding: "70px 24px 90px 24px",
    boxSizing: "border-box",
    flexGrow: 1,
  },
  introHeader: {
    maxWidth: "600px",
    margin: "0 auto 72px auto",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  introTitle: {
    margin: 0,
    fontSize: "23px",
    lineHeight: "1.4",
    fontWeight: "600",
    color: "#740405",
  },
  introParagraph: {
    margin: 0,
    fontSize: "14px",
    lineHeight: "1.65",
    color: "#4a4542",
  },
  introNote: {
    borderLeft: "2px solid #740405",
    paddingLeft: "14px",
    fontSize: "12px",
    lineHeight: "1.6",
    color: "#6a635f",
  },
  ctaBox: {
    marginTop: "64px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "18px",
  },
  ctaText: {
    margin: 0,
    maxWidth: "460px",
    fontSize: "14px",
    fontStyle: "italic",
    lineHeight: "1.55",
    color: "#740405",
  },
  ctaButton: {
    backgroundColor: "#740405",
    color: "#ffffff",
    textDecoration: "none",
    fontSize: "12px",
    fontWeight: "600",
    padding: "12px 24px",
    borderRadius: "3px",
  },
};