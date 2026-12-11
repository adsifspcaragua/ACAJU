"use client";

import React, { useState } from "react";

const PARCEIROS_PADRAO = [
  {
    id: "rapecca",
    sigla: "RA",
    nome: "RAPECCA",
    href: "/parceiros/rapecca",
  },
  {
    id: "ipesa",
    sigla: "IP",
    nome: "IPESA",
    href: "/parceiros/ipesa",
  },
  {
    id: "cbh-ln",
    sigla: "CB",
    nome: "CBH-LN",
    href: "/parceiros/cbh-ln",
  },
  {
    id: "fehipro",
    sigla: "FE",
    nome: "FEHIPRO",
    href: "/parceiros/fehipro",
  },
  {
    id: "coenister",
    sigla: "CO",
    nome: "COENISTER",
    href: "/parceiros/coenister",
  },
  {
    id: "coletivo-caicara",
    sigla: "CC",
    nome: "Coletivo Caiçara",
    href: "/parceiros/coletivo-caicara",
  },
];

export default function ParceirosHome({
  parceiros = PARCEIROS_PADRAO,
  linkDoacao = "/doar",
  onSelectParceiro,
}) {
  const [hoveredDonate, setHoveredDonate] = useState(false);
  const [hoveredPartnerId, setHoveredPartnerId] = useState(null);
  const [selectedPartnerId, setSelectedPartnerId] = useState(null);

  const handlePartnerClick = (e, parceiro) => {
    setSelectedPartnerId(parceiro.id);
    if (onSelectParceiro) {
      e.preventDefault();
      onSelectParceiro(parceiro);
    }
  };

  return (
    <section style={styles.section} aria-labelledby="titulo-contribua">
      <div style={styles.container}>
        {/* Bloco Superior: Chamada para Doação */}
        <div style={styles.donateBlock}>
          <h2 id="titulo-contribua" style={styles.title}>
            Contribua para nossas causas.
          </h2>

          <p style={styles.subtitle}>
            Sua doação mantém vivos os projetos culturais, ambientais e
            comunitários da ACAJU.
          </p>

          <a
            href={linkDoacao}
            onMouseEnter={() => setHoveredDonate(true)}
            onMouseLeave={() => setHoveredDonate(false)}
            style={{
              ...styles.donateButton,
              backgroundColor: hoveredDonate ? "#690404" : "#961818",
              transform: hoveredDonate ? "translateY(-2px)" : "translateY(0)",
              boxShadow: hoveredDonate
                ? "0 8px 20px rgba(139, 10, 10, 0.25)"
                : "none",
            }}
          >
            <span>Doe Agora</span>

            {/* Breadcrumb visual de feedback no hover */}
            <span
              style={{
                ...styles.donateBreadcrumb,
                width: hoveredDonate ? "100%" : "0%",
                opacity: hoveredDonate ? 1 : 0,
              }}
            />
          </a>
        </div>

        {/* Bloco Inferior: Lista de Parceiros */}
        <div style={styles.partnersBlock}>
          <span style={styles.eyebrow}>PARCEIROS</span>

          <div style={styles.partnersRow} role="list">
            {parceiros.map((parceiro) => {
              const isHovered = hoveredPartnerId === parceiro.id;
              const isSelected = selectedPartnerId === parceiro.id;
              const isHighlighted = isHovered || isSelected;

              return (
                <a
                  key={parceiro.id}
                  href={parceiro.href || "#"}
                  role="listitem"
                  onClick={(e) => handlePartnerClick(e, parceiro)}
                  onMouseEnter={() => setHoveredPartnerId(parceiro.id)}
                  onMouseLeave={() => setHoveredPartnerId(null)}
                  style={{
                    ...styles.partnerItem,
                    transform: isHovered ? "translateY(-2px)" : "translateY(0)",
                  }}
                >
                  {/* Caixa Quadrada com Sigla */}
                  <div
                    style={{
                      ...styles.partnerBox,
                      backgroundColor: isHighlighted ? "#e8d6d1" : "#efe7e3",
                      borderColor: isHighlighted ? "#8b0a0a" : "#dfd3ce",
                      boxShadow: isHighlighted
                        ? "0 6px 14px rgba(139, 10, 10, 0.12)"
                        : "none",
                    }}
                  >
                    <span style={styles.partnerInitials}>{parceiro.sigla}</span>
                  </div>

                  {/* Nome do Parceiro */}
                  <span
                    style={{
                      ...styles.partnerName,
                      color: isHighlighted ? "#8b0a0a" : "#6e6565",
                      fontWeight: isHighlighted ? "600" : "400",
                    }}
                  >
                    {parceiro.nome}
                  </span>

                  {/* Indicador inferior sutil no hover/seleção */}
                  <span
                    style={{
                      ...styles.partnerIndicator,
                      width: isHighlighted ? "24px" : "0px",
                      opacity: isHighlighted ? 1 : 0,
                    }}
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    width: "100%",
    backgroundColor: "#f7f3ed",
    padding: "76px 24px 80px 24px",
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
    textAlign: "center",
  },
  /* --- Bloco de Doação --- */
  donateBlock: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "84px",
  },
  title: {
    color: "#4a0808",
    fontSize: "clamp(26px, 3.5vw, 36px)",
    fontWeight: "400",
    lineHeight: "1.25",
    margin: "0 0 14px 0",
    letterSpacing: "-0.3px",
  },
  subtitle: {
    color: "#764646",
    fontSize: "14px",
    fontWeight: "400",
    lineHeight: "1.6",
    maxWidth: "490px",
    margin: "0 0 28px 0",
  },
  donateButton: {
    position: "relative",
    overflow: "hidden",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#961818",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
    padding: "14px 36px",
    borderRadius: "2px",
    transition:
      "background-color 0.25s ease, transform 0.22s ease, box-shadow 0.22s ease",
  },
  donateBreadcrumb: {
    position: "absolute",
    bottom: 0,
    left: 0,
    height: "3px",
    backgroundColor: "#f6e5c3",
    transition: "width 0.25s ease, opacity 0.25s ease",
  },
  /* --- Bloco de Parceiros --- */
  partnersBlock: {
    width: "100%",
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
    marginBottom: "28px",
  },
  partnersRow: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    gap: "28px",
    flexWrap: "wrap",
  },
  partnerItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textDecoration: "none",
    cursor: "pointer",
    minWidth: "74px",
    transition: "transform 0.22s ease",
  },
  partnerBox: {
    width: "56px",
    height: "56px",
    border: "1px solid #dfd3ce",
    borderRadius: "2px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "10px",
    transition:
      "background-color 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease",
  },
  partnerInitials: {
    color: "#8b0a0a",
    fontSize: "16px",
    fontWeight: "700",
    letterSpacing: "0.5px",
  },
  partnerName: {
    fontSize: "11px",
    lineHeight: "1.3",
    textAlign: "center",
    transition: "color 0.22s ease",
  },
  partnerIndicator: {
    height: "2px",
    backgroundColor: "#8b0a0a",
    marginTop: "6px",
    transition: "width 0.22s ease, opacity 0.22s ease",
  },
};