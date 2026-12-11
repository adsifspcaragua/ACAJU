"use client";

import React, { useState } from "react";

const ABAS_PADRAO = [
  {
    id: "acaju",
    abaTitulo: "ACAJU",
    titulo: "ACAJU",
    descricao:
      "Somos a ASSOCIAÇÃO CAIÇARA JUQUERIQUERÊ (ACAJU), uma entidade civil sem fins lucrativos, fundada em 22 de maio de 2000, dedicada a fins de interesse da cultura caiçara e do Rio Juqueriquerê. Somos, também, sonhadores — sonhamos com uma sociedade mais justa e integrada com a natureza, espalhando os conhecimentos caiçara sobre seus territórios para protegê-los e cuidá-los.",
    imagem: "/images/aba-acaju.jpg", // Substitua pelo caminho real da imagem
    linkTexto: "Saiba mais →",
    linkHref: "/acaju", // Rota de destino a definir
  },
  {
    id: "mini-museu",
    abaTitulo: "Mini-Museu",
    titulo: "MINI-MUSEU",
    descricao:
      "A Casa Caiçara Mini Museu é um dos projetos da ACAJU com objetivo de salvaguardar as narrativas históricas e antropológicas da comunidade do Porto Novo e do modo de vida caiçara do litoral norte paulista. Tal como o nome sugere, é um museu pequenino, ao mesmo tempo familiar e comunitário — nasceu dos sonhos, mutirões, causos e festas das famílias beiradeiras do Rio Juqueriquerê.",
    imagem: "/images/aba-mini-museu.jpg",
    linkTexto: "Saiba mais →",
    linkHref: "/mini-museu",
  },
  {
    id: "mutiroes",
    abaTitulo: "Mutirões",
    titulo: "MUTIRÕES",
    descricao:
      "Mutirão é uma forma de organização utilizada pelas culturas tradicionais para efetuar diferentes atividades — a ideia é juntar muita gente para um trabalho e festa coletiva. A cultura caiçara sempre se utilizou do mutirão para fazer roça, construir casa, pescar, limpar as ruas e fazer festa. Uma andorinha só não faz verão.",
    imagem: "/images/aba-mutiroes.jpg",
    linkTexto: "Saiba mais →",
    linkHref: "/mutiroes",
  },
];

export default function AbasHome({ abas = ABAS_PADRAO }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [hoveredBtn, setHoveredBtn] = useState(false);

  if (!abas || abas.length === 0) return null;

  const abaAtual = abas[activeIndex];

  return (
    <section style={styles.section}>
      {/* Navegação superior das abas (estática, acionada apenas por clique) */}
      <nav style={styles.tabsNav} role="tablist" aria-label="Seções institucionais">
        {abas.map((aba, index) => {
          const isActive = index === activeIndex;
          const isHovered = index === hoveredIndex;

          return (
            <button
              key={aba.id || index}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                ...styles.tabButton,
                color: isActive
                  ? "#8b0a0a"
                  : isHovered
                  ? "#a31616"
                  : "#554b4b",
              }}
            >
              <span>{aba.abaTitulo}</span>

              {/* Indicador visual (breadcrumb) da aba ativa e do hover */}
              <span
                style={{
                  ...styles.tabIndicator,
                  ...(isActive
                    ? styles.tabIndicatorActive
                    : isHovered
                    ? styles.tabIndicatorHover
                    : styles.tabIndicatorHidden),
                }}
              />
            </button>
          );
        })}
      </nav>

      {/* Conteúdo da aba selecionada */}
      <div style={styles.contentContainer} role="tabpanel">
        {/* Coluna da Imagem Quadrada à Esquerda */}
        <div style={styles.imageWrapper}>
          <img
            src={encodeURI(abaAtual.imagem)}
            alt={abaAtual.titulo}
            style={styles.image}
          />
        </div>

        {/* Coluna de Texto e Botão à Direita */}
        <div style={styles.textWrapper}>
          <h2 style={styles.contentTitle}>{abaAtual.titulo}</h2>

          <p style={styles.contentDescription}>{abaAtual.descricao}</p>

          <a
            href={abaAtual.linkHref || "#"}
            onMouseEnter={() => setHoveredBtn(true)}
            onMouseLeave={() => setHoveredBtn(false)}
            style={{
              ...styles.button,
              backgroundColor: hoveredBtn ? "#690404" : "#8b0a0a",
            }}
          >
            {abaAtual.linkTexto || "Saiba mais →"}
          </a>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    width: "100%",
    backgroundColor: "#ffffff",
    padding: "56px 24px 80px 24px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "'Poppins', sans-serif",
    boxSizing: "border-box",
  },
  tabsNav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "44px",
    marginBottom: "56px",
    flexWrap: "wrap",
  },
  tabButton: {
    position: "relative",
    background: "none",
    border: "none",
    padding: "8px 4px 12px 4px",
    fontSize: "20px",
    fontWeight: "600",
    fontFamily: "'Poppins', sans-serif",
    cursor: "pointer",
    transition: "color 0.25s ease",
    outline: "none",
  },
  tabIndicator: {
    position: "absolute",
    bottom: 0,
    left: 0,
    height: "4px",
    transition: "all 0.25s ease",
  },
  tabIndicatorActive: {
    width: "100%",
    backgroundColor: "#8b0a0a",
    opacity: 1,
  },
  tabIndicatorHover: {
    width: "100%",
    backgroundColor: "rgba(139, 10, 10, 0.35)",
    opacity: 1,
  },
  tabIndicatorHidden: {
    width: "0%",
    backgroundColor: "transparent",
    opacity: 0,
  },
  contentContainer: {
    width: "100%",
    maxWidth: "980px",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    gap: "48px",
    flexWrap: "wrap",
  },
  imageWrapper: {
    width: "350px",
    height: "350px",
    flexShrink: 0,
    overflow: "hidden",
    backgroundColor: "#f2f2f2",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  textWrapper: {
    flex: "1 1 420px",
    maxWidth: "560px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    paddingTop: "14px",
  },
  contentTitle: {
    color: "#8b0a0a",
    fontSize: "19px",
    fontWeight: "700",
    letterSpacing: "2.5px",
    textTransform: "uppercase",
    margin: "0 0 22px 0",
  },
  contentDescription: {
    color: "#2b2b2b",
    fontSize: "15px",
    fontWeight: "400",
    lineHeight: "1.75",
    margin: "0 0 32px 0",
  },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#8b0a0a",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
    padding: "13px 26px",
    borderRadius: "2px",
    transition: "background-color 0.25s ease",
  },
};