"use client";

import React, { useState } from "react";

const ACOES_PADRAO = [
  {
    id: "mutirao-limpeza",
    titulo: "Participe dos Mutirões de Limpeza",
    href: "/acoes/mutiroes-de-limpeza",
    icone: "vassoura",
  },
  {
    id: "mutirao-plantio",
    titulo: "Participe dos Mutirões de Plantio",
    href: "/acoes/mutiroes-de-plantio",
    icone: "broto",
  },
  {
    id: "inventario-participativo",
    titulo: "Registre Memórias no Inventário Participativo",
    href: "/acoes/inventario-participativo",
    icone: "livro",
  },
  {
    id: "troca-saberes",
    titulo: "Troque Saberes, Produtos e Serviços",
    href: "/acoes/troca-de-saberes",
    icone: "troca",
  },
  {
    id: "mini-museu",
    titulo: "Visite a Casa Caiçara Mini-Museu",
    href: "/mini-museu",
    icone: "museu",
  },
  {
    id: "apoie-acaju",
    titulo: "Apoie e Participe das Ações da ACAJU",
    href: "/apoie",
    icone: "megafone",
  },
];

function IconeAcao({ tipo }) {
  const svgProps = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#8b0a0a",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  switch (tipo) {
    case "vassoura":
      return (
        <svg {...svgProps}>
          <path d="M19 5L11 13" />
          <path d="M9.5 11.5L12.5 14.5" />
          <path d="M11 13L6.5 15.5L5 20L9.5 18.5L12 14" />
        </svg>
      );
    case "broto":
      return (
        <svg {...svgProps}>
          <path d="M12 20V10" />
          <path d="M12 13C12 9.5 9 7 5.5 7C5.5 10.5 8 13 12 13Z" />
          <path d="M12 11C12 7.5 15 5 18.5 5C18.5 8.5 16 11 12 11Z" />
        </svg>
      );
    case "livro":
      return (
        <svg {...svgProps}>
          <path d="M2 5.5C2 4.95 2.45 4.5 3 4.5H9C10.66 4.5 12 5.84 12 7.5V19.5C12 18.4 11.1 17.5 10 17.5H3C2.45 17.5 2 17.05 2 16.5V5.5Z" />
          <path d="M22 5.5C22 4.95 21.55 4.5 21 4.5H15C13.34 4.5 12 5.84 12 7.5V19.5C12 18.4 12.9 17.5 14 17.5H21C21.55 17.5 22 17.05 22 16.5V5.5Z" />
        </svg>
      );
    case "troca":
      return (
        <svg {...svgProps}>
          <path d="M6 9H18L15 6" />
          <path d="M18 15H6L9 18" />
        </svg>
      );
    case "museu":
      return (
        <svg {...svgProps}>
          <path d="M3 9L12 4L21 9H3Z" />
          <path d="M6 9V17" />
          <path d="M10 9V17" />
          <path d="M14 9V17" />
          <path d="M18 9V17" />
          <path d="M4 17H20" />
          <path d="M3 20H21" />
        </svg>
      );
    case "megafone":
      return (
        <svg {...svgProps}>
          <path d="M18 6L9 10H5C4.45 10 4 10.45 4 11V13C4 13.55 4.45 14 5 14H9L18 18V6Z" />
          <path d="M8 14L9.5 19" />
          <path d="M20.5 10.5C21.2 11.4 21.2 12.6 20.5 13.5" />
        </svg>
      );
    default:
      return null;
  }
}

export default function AcoesColetivas({ acoes = ACOES_PADRAO }) {
  const [hoveredId, setHoveredId] = useState(null);

  if (!acoes || acoes.length === 0) return null;

  return (
    <section style={styles.section} aria-labelledby="titulo-acoes-coletivas">
      <div style={styles.container}>
        <span style={styles.eyebrow}>AÇÕES COLETIVAS</span>
        <h2 id="titulo-acoes-coletivas" style={styles.title}>
          Sobre o que podemos fazer
        </h2>

        <div style={styles.grid}>
          {acoes.map((acao) => {
            const isHovered = hoveredId === acao.id;

            return (
              <a
                key={acao.id}
                href={acao.href || "#"}
                onMouseEnter={() => setHoveredId(acao.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  ...styles.card,
                  transform: isHovered ? "translateY(-2px)" : "translateY(0)",
                  boxShadow: isHovered
                    ? "0 6px 18px rgba(0, 0, 0, 0.08)"
                    : "none",
                }}
              >
                <div style={styles.iconWrapper}>
                  <IconeAcao tipo={acao.icone} />
                </div>

                <span style={styles.cardTitle}>{acao.titulo}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    width: "100%",
    backgroundColor: "#ffffff",
    padding: "64px 24px 80px 24px",
    fontFamily: "'Poppins', sans-serif",
    boxSizing: "border-box",
  },
  container: {
    width: "100%",
    maxWidth: "980px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  eyebrow: {
    color: "#8b0a0a",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "1.8px",
    textTransform: "uppercase",
    marginBottom: "8px",
  },
  title: {
    color: "#1e1a1a",
    fontSize: "30px",
    fontWeight: "600",
    margin: "0 0 42px 0",
    textAlign: "center",
  },
  grid: {
    width: "100%",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "18px",
  },
  card: {
    backgroundColor: "#f6f2ec",
    border: "1px solid #e4ddd3",
    borderRadius: "2px",
    padding: "36px 28px",
    minHeight: "148px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    textDecoration: "none",
    cursor: "pointer",
    boxSizing: "border-box",
    transition: "transform 0.22s ease, box-shadow 0.22s ease",
  },
  iconWrapper: {
    marginBottom: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    color: "#241e1e",
    fontSize: "14px",
    fontWeight: "600",
    lineHeight: "1.45",
    maxWidth: "240px",
  },
};