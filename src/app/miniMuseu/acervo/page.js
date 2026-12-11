import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Carrossel from "@/components/Carrossel";
import AcervoList from "@/components/AcervoList";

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

  mainContent: {
    flexGrow: 1,
    width: "100%",
    maxWidth: "820px",
    margin: "0 auto",
    padding: "64px 20px 100px 20px",
    display: "flex",
    flexDirection: "column",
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

export default function AcervoPage() {
  const itensAcervo = [];

  const imagensBanner = [
    "/carrossel/acervo1.jpeg",
    "/carrossel/acervo4.jpeg",
  ];

  return (
    <div style={styles.container}>
      <Navbar />

      <div className="carrossel-acervo">
        <Carrossel
          title="Galeria do Acervo"
          images={imagensBanner}
        />
      </div>

      <style>{`
        /* Padrão geral */
        .carrossel-acervo img {
          object-fit: cover !important;
        }

        /* Ajuste individual: acervo1.jpeg */
        .carrossel-acervo img[src*="acervo1.jpeg"] {
          object-position: center 45% !important;
        }
        .carrossel-acervo div[style*="acervo1.jpeg"] {
          background-position: center 45% !important;
        }

        /* Ajuste individual: acervo4.jpeg */
        .carrossel-acervo img[src*="acervo4.jpeg"] {
          object-position: center 50% !important;
        }
        .carrossel-acervo div[style*="acervo4.jpeg"] {
          background-position: center 50% !important;
        }
      `}</style>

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