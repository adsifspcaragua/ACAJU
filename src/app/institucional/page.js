import React from "react";
import Link from "next/link";
import NavbarACAJU from "@/components/Navbar";
import Footer from "@/components/Footer";
import Carrossel from "@/components/Carrossel";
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

  const imagensBanner = [
    "/carrossel/institucional1.jpeg",
    "/carrossel/institucional2.jpeg",
    "/carrossel/institucional3.jpeg",
  ];

  return (
    <div style={styles.container}>
      <NavbarACAJU />

      <div className="carrossel-institucional">
        <Carrossel title="Institucional" images={imagensBanner} />
      </div>

      <style>{`
        /* Padrão geral */
        .carrossel-institucional img {
          object-fit: cover !important;
        }

        /* =========================================================
           AJUSTE INDIVIDUAL: institucional1.jpeg
           - object-position: 0% (topo) | 50% (centro) | 100% (base)
           - scale / background-size: 1 (normal) | 0.9 / 90% (menos zoom)
           ========================================================= */
        .carrossel-institucional img[src*="institucional1.jpeg"] {
          object-fit: cover !important;
          object-position: center 60% !important;
          transform: scale(1) !important;
          background-color: #1a1a1a !important;
        }
        .carrossel-institucional div[style*="institucional1.jpeg"] {
          background-size: 100% auto !important;
          background-repeat: no-repeat !important;
          background-position: center 60% !important;
          background-color: #1a1a1a !important;
        }

        /* =========================================================
           AJUSTE INDIVIDUAL: institucional2.jpeg
           ========================================================= */
        .carrossel-institucional img[src*="institucional2.jpeg"] {
          object-fit: cover !important;
          object-position: center 40% !important;
          transform: scale(1) !important;
          background-color: #1a1a1a !important;
        }
        .carrossel-institucional div[style*="institucional2.jpeg"] {
          background-size: 100% auto !important;
          background-repeat: no-repeat !important;
          background-position: center 40% !important;
          background-color: #1a1a1a !important;
        }

        /* =========================================================
           AJUSTE INDIVIDUAL: institucional3.jpeg
           ========================================================= */
        .carrossel-institucional img[src*="institucional3.jpeg"] {
          object-fit: cover !important;
          object-position: center 50% !important;
          transform: scale(1) !important;
          background-color: #1a1a1a !important;
        }
        .carrossel-institucional div[style*="institucional3.jpeg"] {
          background-size: 100% auto !important;
          background-repeat: no-repeat !important;
          background-position: center 50% !important;
          background-color: #1a1a1a !important;
        }
      `}</style>

      <main style={styles.mainContent}>
        <header style={styles.introHeader}>
          <h2 style={styles.introTitle}>
            Conhecimento aberto para fortalecer a cultura caiçara e proteger o Rio Juqueriquerê.
          </h2>
          <p style={styles.introParagraph}>
            Reunimos trabalhos acadêmicos, livros, relatórios e documentos produzidos pela ACAJU e por parceiros. Este espaço registra nossa trajetória, dá transparência às ações e ajuda novas pesquisas sobre o território.
          </p>
          <div style={styles.introNote}>
            Os materiais disponíveis podem ser consultados livremente.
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
  mainContent: {
    width: "100%",
    maxWidth: "820px",
    margin: "0 auto",
    padding: "70px 24px 90px 24px",
    boxSizing: "border-box",
    flexGrow: 1,
  },
  introHeader: {
    maxWidth: "640px",
    margin: "0 auto 72px auto",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  introTitle: {
    margin: 0,
    fontSize: "24px",
    lineHeight: "1.4",
    fontWeight: "600",
    color: "#740405",
  },
  introParagraph: {
    margin: 0,
    fontSize: "15px",
    lineHeight: "1.65",
    color: "#4a4542",
  },
  introNote: {
    borderLeft: "2px solid #740405",
    paddingLeft: "16px",
    fontSize: "13px",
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
    fontSize: "15px",
    fontStyle: "italic",
    lineHeight: "1.55",
    color: "#740405",
  },
  ctaButton: {
    backgroundColor: "#740405",
    color: "#ffffff",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: "600",
    padding: "12px 24px",
    borderRadius: "3px",
  },
};