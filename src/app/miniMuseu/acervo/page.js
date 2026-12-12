import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Carrossel from "@/components/Carrossel";
import AcervoList from "@/components/AcervoList";
import { getAllAcervo } from "@/services/admServies";

export const dynamic = "force-dynamic";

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
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "56px 24px 100px 24px",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
  },
  emptyState: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: "15px",
    padding: "32px 16px",
  },
};

export default async function AcervoPage() {
  const itensAcervo = (await getAllAcervo()) || [];

  const imagensBanner = [
    "/carrossel/acervo1.jpeg",
    "/carrossel/acervo4.jpeg",
  ];

  return (
    <div style={styles.container}>
      <Navbar />

      <div className="carrossel-acervo">
        <Carrossel title="Galeria do Acervo" images={imagensBanner} />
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