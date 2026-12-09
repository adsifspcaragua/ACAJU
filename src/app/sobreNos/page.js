import React from "react";
import Link from "next/link";
import NavbarACAJU from "@/components/Navbar";
import Footer from "@/components/Footer";
import Carrossel from "@/components/Carrossel";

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
    maxWidth: "900px",
    margin: "0 auto",
    padding: "50px 20px 100px 20px",
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
  },

  quoteCardHeader: {
    backgroundColor: "#8C1717",
    color: "#ffffff",
    padding: "36px 24px",
    textAlign: "center",
    borderRadius: "12px",
    marginBottom: "30px",
    boxShadow: "0 8px 24px rgba(140, 23, 23, 0.2)",
  },

  quoteHeaderTitle: {
    fontSize: "26px",
    fontStyle: "italic",
    fontWeight: "500",
    margin: "0 0 8px 0",
  },

  quoteHeaderSubtitle: {
    fontSize: "14px",
    color: "rgba(255, 255, 255, 0.85)",
    margin: 0,
  },

  textBlock: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "20px",
  },

  paragraph: {
    fontSize: "18px",
    lineHeight: "1.8",
    margin: "0 0 20px 0",
    color: "#4A4A4A",
    textAlign: "justify",
    fontFamily: "'Poppins', 'Segoe UI', sans-serif",
  },

  highlightText: {
    fontWeight: "bold",
    color: "#8C1717",
  },

  quoteBox: {
    backgroundColor: "#f2ebd9",
    padding: "35px 40px",
    borderRadius: "8px",
    margin: "10px 0 15px 0",
  },

  quoteText: {
    fontSize: "18px",
    fontStyle: "italic",
    color: "#8C1717",
    lineHeight: "1.6",
    margin: 0,
  },

  captionText: {
    fontSize: "13px",
    color: "#666666",
    margin: "0 0 30px 0",
    lineHeight: "1.6",
  },

  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px",
    margin: "10px 0 40px 0",
  },

  infoCard: {
    backgroundColor: "#ffffff",
    padding: "22px 24px",
    borderRadius: "10px",
    border: "1px solid #f0e6e6",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    boxShadow: "0 4px 12px rgba(140, 23, 23, 0.05)",
  },

  infoCardLabel: {
    fontSize: "12px",
    fontWeight: "bold",
    letterSpacing: "1px",
    color: "#8C1717",
  },

  infoCardValue: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#222222",
  },

  certificacoesSection: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    marginTop: "10px",
  },

  sectionTitle: {
    fontSize: "26px",
    fontWeight: "bold",
    color: "#8C1717",
    margin: "0 0 8px 0",
  },

  certCard: {
    backgroundColor: "#f2ebd9",
    borderLeft: "4px solid #8C1717",
    padding: "30px 36px",
    borderRadius: "0 8px 8px 0",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  certCode: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#8C1717",
    margin: 0,
  },

  certName: {
    fontSize: "17px",
    fontWeight: "bold",
    color: "#8C1717",
    margin: "0 0 4px 0",
  },

  certText: {
    fontSize: "15px",
    lineHeight: "1.7",
    color: "#4A4A4A",
    margin: 0,
    textAlign: "justify",
  },

  actionCard: {
    backgroundColor: "#8C1717",
    color: "#ffffff",
    padding: "40px",
    borderRadius: "12px",
    marginTop: "35px",
    boxShadow: "0 8px 24px rgba(140, 23, 23, 0.2)",
  },

  actionTitle: {
    fontSize: "26px",
    fontWeight: "bold",
    margin: "0 0 15px 0",
  },

  actionText: {
    fontSize: "16px",
    lineHeight: "1.6",
    color: "rgba(255, 255, 255, 0.9)",
    marginBottom: "25px",
  },

  actionsContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "16px",
  },

  btnPrimary: {
    backgroundColor: "#b32d2d",
    color: "#ffffff",
    padding: "12px 24px",
    borderRadius: "6px",
    fontSize: "15px",
    fontWeight: "bold",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    transition: "background-color 0.2s",
  },

  btnOutline: {
    backgroundColor: "#ffffff",
    color: "#8C1717",
    padding: "12px 24px",
    borderRadius: "6px",
    fontSize: "15px",
    fontWeight: "bold",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    transition: "background-color 0.2s",
  },
};

export default function QuemSomosPage() {
  const imagensBanner = [
    "/carrossel/casaCaiçara1.jpeg",
    "/carrossel/casaCaiçara2.jpeg",
    "/carrossel/limpeza1.jpeg",
    "/carrossel/plantio1.jpeg",
  ];

  return (
    <div style={styles.container}>
      <NavbarACAJU />

      <Carrossel title="Quem Somos" images={imagensBanner} />

      <main style={styles.mainContent}>
        <div style={styles.quoteCardHeader}>
          <h2 style={styles.quoteHeaderTitle}>
            &quot;Arrelá, primas! Arrelá, primos!&quot;
          </h2>
          <p style={styles.quoteHeaderSubtitle}>
            Antiga e afetuosa saudação caiçara
          </p>
        </div>

        <div style={styles.textBlock}>
          <p style={styles.paragraph}>
            Com essa antiga e afetuosa saudação caiçara, abrimos as portas de casa e nossos
            corações para contar quem são os caiçaras beiradeiros do maior rio navegável do litoral
            norte paulista.
          </p>
          <p style={styles.paragraph}>
            Somos a{" "}
            <strong style={styles.highlightText}>
              ASSOCIAÇÃO CAIÇARA JUQUERIQUERÊ (ACAJU)
            </strong>
            , uma entidade civil, dotada de personalidade jurídica de direito privado, destinada a
            fins de interesse da cultura caiçara e do Rio Juqueriquerê, sem fins lucrativos,
            fundada no dia{" "}
            <strong style={styles.highlightText}>22 de maio de 2000</strong>, com sede na Rua
            Izamira Pinto Santana, nº 560, no bairro Porto Novo, em Caraguatatuba, estado de São
            Paulo.
          </p>
          <p style={styles.paragraph}>
            Constituída por prazo indeterminado, sem fins econômicos, sem cunho político
            partidário, com a finalidade de atender a todos a que a ela se associem, independente da
            classe social, nacionalidade, sexo, raça, cor e crença.
          </p>
        </div>

        <div style={styles.quoteBox}>
          <p style={styles.quoteText}>
            &quot;Somos, também, sonhadores. Sonhamos com uma sociedade mais justa e integrada com
            a natureza. Espalhamos os conhecimentos caiçara sobre seus territórios para protegê-los e
            cuidá-los.&quot;
          </p>
        </div>
        <p style={styles.captionText}>
          Texto retirado da cartilha de Educação Ambiental,{" "}
          <em>&quot;Rio Juqueriquerê: cultura, natureza e clima&quot;</em> — editada pela ACAJU e
          produzida pelos pesquisadores Silvia Regina Paes e Eduardo Gonçalves Ueda.
        </p>

        <div style={styles.infoGrid}>
          <div style={styles.infoCard}>
            <span style={styles.infoCardLabel}>FUNDAÇÃO</span>
            <span style={styles.infoCardValue}>22 de maio de 2000</span>
          </div>
          <div style={styles.infoCard}>
            <span style={styles.infoCardLabel}>SEDE</span>
            <span style={styles.infoCardValue}>Porto Novo, Caraguatatuba — SP</span>
          </div>
          <div style={styles.infoCard}>
            <span style={styles.infoCardLabel}>NATUREZA JURÍDICA</span>
            <span style={styles.infoCardValue}>Entidade civil sem fins lucrativos</span>
          </div>
          <div style={styles.infoCard}>
            <span style={styles.infoCardLabel}>ATUAÇÃO</span>
            <span style={styles.infoCardValue}>Cultura caiçara e Rio Juqueriquerê</span>
          </div>
        </div>

        <div style={styles.certificacoesSection}>
          <h2 style={styles.sectionTitle}>Certificações Federais</h2>
          <p style={styles.paragraph}>
            A ACAJU, enquanto organização civil, também tem certificação do governo federal como{" "}
            <strong style={styles.highlightText}>Ponto de Cultura</strong> e{" "}
            <strong style={styles.highlightText}>Ponto de Memória</strong>:
          </p>

          <div style={styles.certCard}>
            <h3 style={styles.certCode}>PdC</h3>
            <h4 style={styles.certName}>Ponto de Cultura</h4>
            <p style={styles.certText}>
              Os Pontos de Cultura constituem o eixo estruturante da Política Nacional de Cultura
              Viva (PNCV). São iniciativas culturais de base comunitária reconhecidas pelo Estado por
              sua atuação contínua nos territórios, por sua capacidade de articulação social e por sua
              contribuição para a garantia dos direitos culturais.
            </p>
            <p style={styles.certText}>
              A política beneficia a sociedade em geral e, prioritariamente, povos, grupos,
              comunidades e populações em situação de vulnerabilidade social, com acesso reduzido aos
              meios de produção, registro, fruição e difusão cultural, especialmente quando seus
              direitos humanos, sociais, culturais ou sua identidade cultural estão ameaçados.
            </p>
          </div>

          <div style={styles.certCard}>
            <h3 style={styles.certCode}>PdM</h3>
            <h4 style={styles.certName}>Ponto de Memória</h4>
            <p style={styles.certText}>
              A certificação como Ponto de Memória é a titulação concedida pelo Instituto Brasileiro
              de Museus (Ibram), nos termos da Portaria Ibram nº 4.037, de 5 de maio de 2026, a
              entidades e coletivos culturais que atendam aos requisitos do Programa Pontos de
              Memória.
            </p>
            <p style={styles.certText}>
              Podem ser certificados grupos que atuem na identificação, no registro, na pesquisa, na
              preservação e na difusão do patrimônio e das referências culturais de diferentes
              comunidades, contribuindo para a valorização da memória social por meio de ações de
              museologia social, gestão participativa e vínculo com seu território.
            </p>
            <p style={styles.certText}>
              Os certificados passam a integrar o Cadastro Nacional de Pontos de Memória, ficam
              habilitados a participar das políticas públicas vinculadas ao programa e ampliam suas
              possibilidades de articulação com outras instituições e redes de museologia social.
            </p>
          </div>
        </div>

        <div style={styles.actionCard}>
          <h2 style={styles.actionTitle}>Conheça Nossos Espaços e Projetos</h2>
          <p style={styles.actionText}>
            Acompanhe as ações comunitárias, educativas e culturais desenvolvidas no território do
            Rio Juqueriquerê e visite o nosso espaço de memória.
          </p>
          <div style={styles.actionsContainer}>
            <Link href="/projetos" style={styles.btnPrimary}>
              Ver nossos projetos <span>→</span>
            </Link>
            <Link href="/miniMuseu/casa-caicara" style={styles.btnOutline}>
              Visitar o Mini-Museu
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}