import Footer from "@/components/Footer";
import NavbarACAJU from "@/components/Navbar";
import Carrossel from "@/components/Carrossel";
import NoticiasList from "@/components/NoticiasList";
import { getAllNoticias } from "@/services/admServies";

export default async function NoticiasPage() {
  const noticias = await getAllNoticias();

  const imagensBanner = [
    "/carrossel/noticias1.jpeg",
    "/carrossel/noticias2.jpeg",
    "/carrossel/contato.jpeg",
  ];

  return (
    <div style={styles.container}>
      <NavbarACAJU />

      <div className="carrossel-noticias">
        <Carrossel title="Notícias" images={imagensBanner} />
      </div>

      <main style={styles.mainContent} className="noticias-cards-wrapper">
        <NoticiasList noticias={noticias} />
      </main>

      <style>{`
        /* Padrão geral do carrossel */
        .carrossel-noticias img {
          object-fit: cover !important;
        }

        /* =========================================================
           AJUSTE INDIVIDUAL: noticias1.jpeg
           - object-position: 0% (topo) | 50% (centro) | 100% (base)
           - scale / background-size: 1 (normal) | 0.9 / 90% (menos zoom)
           ========================================================= */
        .carrossel-noticias img[src*="noticias1.jpeg"] {
          object-fit: cover !important;
          object-position: center 30% !important;
          transform: scale(1) !important;
          background-color: #1a1a1a !important;
        }
        .carrossel-noticias div[style*="noticias1.jpeg"] {
          background-size: 100% auto !important;
          background-repeat: no-repeat !important;
          background-position: center 30% !important;
          background-color: #1a1a1a !important;
        }

        /* =========================================================
           AJUSTE INDIVIDUAL: noticias2.jpeg
           ========================================================= */
        .carrossel-noticias img[src*="noticias2.jpeg"] {
          object-fit: cover !important;
          object-position: center 40% !important;
          transform: scale(1) !important;
          background-color: #1a1a1a !important;
        }
        .carrossel-noticias div[style*="noticias2.jpeg"] {
          background-size: 100% auto !important;
          background-repeat: no-repeat !important;
          background-position: center 40% !important;
          background-color: #1a1a1a !important;
        }

        /* =========================================================
           AJUSTE INDIVIDUAL: contato.jpeg
           ========================================================= */
        .carrossel-noticias img[src*="contato.jpeg"] {
          object-fit: cover !important;
          object-position: center 70% !important;
          transform: scale(1) !important;
          background-color: #1a1a1a !important;
        }
        .carrossel-noticias div[style*="contato.jpeg"] {
          background-size: 100% auto !important;
          background-repeat: no-repeat !important;
          background-position: center 70% !important;
          background-color: #1a1a1a !important;
        }

        /* Cards de notícias */
        .noticias-cards-wrapper img {
          width: 340px !important;
          min-width: 340px !important;
          height: 240px !important;
          object-fit: cover !important;
          object-position: center !important;
          display: block;
        }

        @media (max-width: 768px) {
          .noticias-cards-wrapper img {
            width: 100% !important;
            min-width: 100% !important;
            height: 220px !important;
          }
        }
      `}</style>

      <Footer />
    </div>
  );
}

const styles = {
  container: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#faf8f5",
    display: "flex",
    flexDirection: "column",
  },
  mainContent: {
    maxWidth: "950px",
    width: "100%",
    margin: "0 auto",
    padding: "36px 20px 80px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "24px",
    boxSizing: "border-box",
    flexGrow: 1,
  },
};