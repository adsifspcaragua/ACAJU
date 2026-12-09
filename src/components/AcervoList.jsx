"use client";

import { useState } from "react";

const LIMITE_POR_PAGINA = 6;

export default function AcervoList({ itens = [] }) {
  const [paginaAtual, setPaginaAtual] = useState(0);

  const totalPaginas = Math.ceil(itens.length / LIMITE_POR_PAGINA);
  const inicio = paginaAtual * LIMITE_POR_PAGINA;
  const itensPagina = itens.slice(inicio, inicio + LIMITE_POR_PAGINA);

  const irParaPagina = (novaPagina) => {
    setPaginaAtual(novaPagina);
  };

  if (itens.length === 0) {
    return (
      <div style={styles.emptyBox}>
        <p style={styles.emptyTitle}>Nenhum item cadastrado no acervo ainda.</p>
        <p style={styles.emptyText}>
          As peças e registros adicionados no painel administrativo aparecerão aqui.
        </p>
      </div>
    );
  }

  return (
    <>
      <div style={styles.grid}>
        {itensPagina.map((item, index) => {
          const imagemSrc = item.imagem || item.image || "";

          return (
            <article key={item.id ?? index} style={styles.card}>
              {imagemSrc && (
                <div style={styles.imageWrapper}>
                  <img
                    src={encodeURI(imagemSrc)}
                    alt={item.titulo || item.title || "Item do acervo"}
                    style={styles.cardImage}
                  />
                </div>
              )}

              <div style={styles.cardBody}>
                <h2 style={styles.cardTitle}>{item.titulo || item.title}</h2>
                <p style={styles.cardDescription}>
                  {item.descricao || item.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {totalPaginas > 1 && (
        <div style={styles.paginationContainer}>
          {paginaAtual > 0 && (
            <button
              type="button"
              style={styles.btnPagina}
              onClick={() => irParaPagina(paginaAtual - 1)}
            >
              ← Página anterior
            </button>
          )}

          {paginaAtual < totalPaginas - 1 && (
            <button
              type="button"
              style={styles.btnPagina}
              onClick={() => irParaPagina(paginaAtual + 1)}
            >
              Próxima página →
            </button>
          )}
        </div>
      )}
    </>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "24px",
    width: "100%",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "6px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
    border: "1px solid #ece6de",
    display: "flex",
    flexDirection: "column",
  },
  imageWrapper: {
    width: "100%",
    height: "200px",
    backgroundColor: "#e5e7eb",
    overflow: "hidden",
  },
  cardImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  cardBody: {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  cardTitle: {
    fontSize: "17px",
    fontWeight: "700",
    color: "#222222",
    margin: 0,
    lineHeight: "1.35",
  },
  cardDescription: {
    fontSize: "14px",
    color: "#555555",
    lineHeight: "1.6",
    margin: 0,
  },
  emptyBox: {
    width: "100%",
    backgroundColor: "#ffffff",
    border: "1px solid #ece6de",
    borderRadius: "8px",
    padding: "48px 24px",
    textAlign: "center",
    boxSizing: "border-box",
  },
  emptyTitle: {
    fontSize: "17px",
    fontWeight: "600",
    color: "#8C1717",
    margin: "0 0 8px 0",
  },
  emptyText: {
    fontSize: "14px",
    color: "#6b7280",
    margin: 0,
  },
  paginationContainer: {
    marginTop: "32px",
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    width: "100%",
  },
  btnPagina: {
    backgroundColor: "#8C1717",
    color: "#ffffff",
    border: "none",
    padding: "12px 28px",
    borderRadius: "4px",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
  },
};