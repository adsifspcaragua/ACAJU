import React from "react";
import NavbarACAJU from "@/components/Navbar";
import Footer from "@/components/Footer";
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

  return (
    <div style={styles.container}>
      <NavbarACAJU />

      <section style={styles.heroSection}>
        <div style={styles.heroOverlay} />
        <div style={styles.heroTitleContainer}>
          <h1 style={styles.heroTitle}>Memórias Caiçaras</h1>
        </div>
      </section>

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