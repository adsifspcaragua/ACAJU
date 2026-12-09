import React from "react";
import NavbarACAJU from "@/components/Navbar";
import Footer from "@/components/Footer";
import AcervoList from "@/components/AcervoList";

const BANNER_IMAGE = "";

export default async function AcervoPage() {
  // No primeiro momento não busca nada; quando integrar com o admin,
  // basta carregar os registros aqui e passar para <AcervoList itens={itensAcervo} />.
  const itensAcervo = [];

  return (
    <div style={styles.container}>
      <NavbarACAJU />

      <section
        style={{
          ...styles.heroBanner,
          ...(BANNER_IMAGE
            ? { backgroundImage: `url("${encodeURI(BANNER_IMAGE)}")` }
            : {}),
        }}
      >
        <div style={styles.heroOverlay} />
        <div style={styles.titleBox}>
          <h1 style={styles.heroTitle}>Galeria do Acervo</h1>
        </div>
      </section>

      <main style={styles.mainContent}>
        <header style={styles.introHeader}>
          <h2 style={styles.introTitle}>
           Antes das vitrines e dos catálogos, cada peça reunida pelo museu guarda o gesto, o saber e a memória de quem viveu o território.
          </h2>

          <p style={styles.introParagraph}>
            Ferramentas de trabalho, objetos do cotidiano e registros comunitários ganham sentido
             quando expostos como testemunhos vivos da história caiçara. Esta exposição aproxima o
              olhar de quem visita às práticas que moldaram a relação com o rio, a mata e a comunidade.
          </p>

          <blockquote style={styles.introQuote}>
            Explore os itens catalogados quando disponíveis.
            <br />
            Cada registro faz parte da história viva do território.
          </blockquote>
        </header>

        {itensAcervo.length === 0 ? (
          <div style={styles.emptyState}>
            Nenhum item do acervo disponível no momento.
          </div>
        ) : (
          <AcervoList itens={itensAcervo} />
        )}
      </main>

      <Footer />
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    width: "100%",
    backgroundColor: "#f9f7f4",
    margin: 0,
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    color: "#333333",
  },
  heroBanner: {
    position: "relative",
    width: "100%",
    height: "280px",
    marginTop: "70px",
    backgroundColor: "#3a3532",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  heroOverlay: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(0, 0, 0, 0.35)",
    zIndex: 1,
  },
  titleBox: {
    position: "relative",
    zIndex: 2,
    backgroundColor: "#740405",
    padding: "14px 40px",
    borderRadius: "2px",
  },
  heroTitle: {
    color: "#ffffff",
    fontSize: "34px",
    fontWeight: "700",
    margin: 0,
    fontFamily: "'Poppins', sans-serif",
  },
  mainContent: {
    flexGrow: 1,
    width: "100%",
    maxWidth: "820px",
    margin: "0 auto",
    padding: "64px 20px 100px 20px",
    boxSizing: "border-box",
  },
  introHeader: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    marginBottom: "56px",
  },
  introTitle: {
    fontSize: "28px",
    lineHeight: "1.3",
    fontWeight: "700",
    color: "#740405",
    margin: 0,
    fontFamily: "'Poppins', sans-serif",
  },
  introParagraph: {
    fontSize: "15px",
    lineHeight: "1.65",
    color: "#4a4a4a",
    margin: 0,
  },
  introQuote: {
    margin: "4px 0 0 0",
    paddingLeft: "16px",
    borderLeft: "3px solid #740405",
    fontSize: "14px",
    lineHeight: "1.6",
    color: "#555555",
  },
  emptyState: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: "15px",
    padding: "32px 16px",
  },
};