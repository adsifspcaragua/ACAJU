import Link from "next/link";
import Footer from "../components/Footer";
import NavbarACAJU from "../components/Navbar";
import CarrosselHome from "../components/CarrosselHome";
import AbasHome from "../components/AbasHome";
import FiquePorDentro from "../components/FiquePorDentro";
import VisiteAcaju from "../components/VisiteAcaju";
import AcoesColetivas from "../components/AcoesColetivas";
import ParceirosHome from "../components/ParceirosHome";
import LetreiroHome from "../components/LetreiroHome";

export default function Home() {
  return (
    <div style={styles.page}>
       <NavbarACAJU />
      
      <main style={styles.mainContent}>
        <CarrosselHome />
        <AbasHome />
        <LetreiroHome />
        <FiquePorDentro />
        <VisiteAcaju />
        <AcoesColetivas />
        <ParceirosHome />
      </main>

      <Footer />
    </div>
  );
}

const styles = {
  page: {
    width: "100%",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between", 
    margin: 0,
    padding: 0, 
    boxSizing: "border-box",
  },
  mainContent: {
    flexGrow: 1, 
  },
};