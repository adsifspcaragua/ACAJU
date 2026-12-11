import React from "react";
import NavbarACAJU from "@/components/Navbar";
import Footer from "@/components/Footer";
import Carrossel from "@/components/Carrossel";
import MemoriasList from "@/components/MemoriasList";

async function getMemorias() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/memorias`, {
      cache: "no-store",
    });

    if (!res.ok) return [];

    const data = await res.json();
    return Array.isArray(data) ? data : data.memorias || [];
  } catch {
    return [];
  }
}

export default async function MemoriasPage() {
  const memorias = await getMemorias();

  const imagensBanner = [
    //"/carrossel/memorias1.jpeg",
    "/carrossel/memorias2.jpeg",
    "/carrossel/memorias3.jpeg",
  ];

  return (
    <div style={styles.container}>
      <NavbarACAJU />

      <div className="carrossel-memorias">
        <Carrossel
          title="Memórias Caiçaras"
          images={imagensBanner}
        />
      </div>

      <style>{`
        /* Padrão geral */
        .carrossel-memorias img {
          object-fit: cover !important;
        }


        /* Ajuste individual: memorias2.jpeg */
        .carrossel-memorias img[src*="memorias2.jpeg"] {
          object-position: center 10% !important;
        }
        .carrossel-memorias div[style*="memorias2.jpeg"] {
          background-position: center 10% !important;
        }

        /* Ajuste individual: memorias3.jpeg */
        .carrossel-memorias img[src*="memorias3.jpeg"] {
          object-position: center 45% !important;
        }
        .carrossel-memorias div[style*="memorias3.jpeg"] {
          background-position: center 45% !important;
        }
      `}</style>

      <main style={styles.mainContent}>
        <header style={styles.introHeader}>
          <h2 style={styles.introTitle}>
            Antes das pontes, das ruas e dos condomínios, o Rio Juqueriquerê já era caminho, mesa e morada.
          </h2>
          <p style={styles.introParagraph}>
            Foi nas suas margens que famílias caiçaras construíram uma vida inteira de pesca, canoa e mutirão. Essa memória mora em quem viveu e precisa ser registrada para continuar atravessando gerações.
          </p>
          <div style={styles.introNote}>
            Escolha um nome abaixo, leia o começo da história e abra o restante quando quiser.
            <br />
            Cada lembrança foi compartilhada por quem viveu o território.
          </div>
        </header>

        <MemoriasList memorias={memorias} />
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
    maxWidth: "980px",
    margin: "0 auto",
    padding: "70px 24px 110px 24px",
    boxSizing: "border-box",
    flexGrow: 1,
  },
  introHeader: {
    maxWidth: "640px",
    margin: "0 auto 70px auto",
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
};