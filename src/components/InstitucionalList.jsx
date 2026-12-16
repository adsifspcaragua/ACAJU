"use client";

import React from "react";

const CORES_BARRA = ["#4A0000", "#8B0000", "#7FA682", "#C9A7A7", "#F7E3BA", "#B8292F"];

export default function InstitucionalList({ itens = [] }) {
  return (
    <section style={styles.section}>
      <div style={styles.sectionHeader}>
        <div>
          <span style={styles.kicker}>BIBLIOTECA INSTITUCIONAL</span>
          <h2 style={styles.sectionTitle}>Acervo e pesquisas</h2>
        </div>
        <span style={styles.countText}>
          {itens.length} {itens.length === 1 ? "documento" : "documentos"}
        </span>
      </div>

      <div style={styles.listContainer}>
        {itens.map((item, index) => {
          const corBarra = CORES_BARRA[index % CORES_BARRA.length];
          const titulo = item.titulo || item.title || item.nome || "";
          const descricao = item.descricao || item.description || item.resumo || "";
          const pdfUrl =
            item.pdfUrl ||
            item.pdf_url ||
            item.arquivoUrl ||
            item.arquivo_url ||
            item.url ||
            item.fileUrl ||
            "";

          return (
            <div
              key={item.id ?? index}
              style={{
                ...styles.rowItem,
                borderBottom:
                  index < itens.length - 1
                    ? "1px solid rgba(58, 53, 50, 0.1)"
                    : "none",
              }}
            >
              <div style={styles.titleRow}>
                <span
                  style={{
                    ...styles.barraLateral,
                    backgroundColor: corBarra,
                  }}
                />
                <div style={styles.infoCol}>
                  <h3 style={styles.docTitle}>{titulo}</h3>
                  {descricao && <p style={styles.docDesc}>{descricao}</p>}
                </div>
              </div>

              {pdfUrl ? (
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.pdfCircle}
                >
                  Abrir PDF
                </a>
              ) : (
                <span
                  style={{
                    ...styles.pdfCircle,
                    ...styles.pdfCircleDisabled,
                  }}
                >
                  Abrir PDF
                </span>
              )}
            </div>
          );
        })}

        {itens.length === 0 && (
          <p style={styles.emptyMessage}>
            Nenhum documento institucional disponível no momento.
          </p>
        )}
      </div>
    </section>
  );
}

const styles = {
  section: {
    width: "100%",
  },
  sectionHeader: {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: "36px",
    gap: "16px",
    flexWrap: "wrap",
  },
  kicker: {
    display: "block",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "1.6px",
    textTransform: "uppercase",
    color: "#5A0000",
    marginBottom: "6px",
  },
  sectionTitle: {
    margin: 0,
    fontSize: "26px",
    fontWeight: "700",
    color: "#1A1A1A",
    letterSpacing: "-0.3px",
  },
  countText: {
    fontSize: "13px",
    color: "#7a736e",
  },
  listContainer: {
    display: "flex",
    flexDirection: "column",
  },
  rowItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "32px",
    padding: "32px 0",
  },
  infoCol: {
    flex: 1,
    maxWidth: "620px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  titleRow: {
    display: "flex",
    alignItems: "stretch",
    gap: "12px",
  },
  barraLateral: {
    width: "6px",
    minHeight: "68px",
    alignSelf: "stretch",
    borderRadius: "9999px",
    flexShrink: 0,
  },
  docTitle: {
    margin: 0,
    fontSize: "18px",
    fontWeight: "700",
    color: "#1A1A1A",
  },
  docDesc: {
    margin: 0,
    fontSize: "14px",
    lineHeight: "1.6",
    color: "#4A4A4A",
  },
  pdfCircle: {
    width: "72px",
    height: "72px",
    borderRadius: "50%",
    backgroundColor: "#5A0000",
    color: "#ffffff",
    fontSize: "12px",
    fontWeight: "600",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    flexShrink: 0,
  },
  pdfCircleDisabled: {
    opacity: 0.45,
    cursor: "not-allowed",
  },
  emptyMessage: {
    fontSize: "16px",
    color: "#4A4A4A",
    padding: "40px 20px",
    textAlign: "center",
  },
};