import NavbarACAJU from "@/components/Navbar";
import Footer from "@/components/Footer";
import Carrossel from "@/components/Carrossel";
import MemoriasList from "@/components/MemoriasList";
import { getMemoriasCaicaras } from "@/services/admServies";
import pageStyles from "./MemoriasCaicaras.module.css";

export const dynamic = "force-dynamic";

export default async function MemoriasPage() {
  const memorias = await getMemoriasCaicaras();

  const imagensBanner = [
    //"/carrossel/memorias1.jpeg",
    "/carrossel/memorias2.jpeg",
    "/carrossel/memorias3.jpeg",
  ];

  return (
    <div style={styles.container}>
      <NavbarACAJU />

      <div className={pageStyles.carouselWrapper}>
        <Carrossel
          title="Memórias Caiçaras"
          images={imagensBanner}
          imagePositions={{
            "/carrossel/memorias2.jpeg": "center 10%",
            "/carrossel/memorias3.jpeg": "center 45%",
          }}
        />
      </div>

      <main
        className={pageStyles.mainContent}
        style={styles.mainContent}
      >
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