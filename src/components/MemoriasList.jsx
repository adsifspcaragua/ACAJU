"use client";

import React, { useState } from "react";

const LIMITE_POR_PAGINA = 6;
const HALOS = ["#f3e2b3", "#e5c6c6"];

export default function MemoriasList({ memorias = [] }) {
  const [paginaAtual, setPaginaAtual] = useState(0);
  const [abertos, setAbertos] = useState({});

  const totalPaginas = Math.ceil(memorias.length / LIMITE_POR_PAGINA);
  const inicio = paginaAtual * LIMITE_POR_PAGINA;
  const memoriasPagina = memorias.slice(inicio, inicio + LIMITE_POR_PAGINA);

  const irParaPagina = (novaPagina) => {
    setPaginaAtual(novaPagina);
    setAbertos({});
  };

  const toggleHistoria = (id) => {
    setAbertos((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div style={styles.timelineWrapper}>
      {memoriasPagina.length > 0 && <div style={styles.linhaPontilhada} />}

      {memoriasPagina.map((item, index) => {
        const inverter = index % 2 === 1;
        const estaAberto = !!abertos[item.id];
        const haloCor = item.haloCor || HALOS[index % HALOS.length];
        const nome = item.nome || item.title || item.titulo || "";
        const textoCompleto = (
          item.content ||
          item.conteudo ||
          item.historia ||
          item.resumo ||
          ""
        ).trim();
        const foto = item.coverImage || item.foto || item.imagem || "";

        const limiteResumo = 140;
        const temMaisTexto = textoCompleto.length > limiteResumo;
        const textoExibido =
          estaAberto || !temMaisTexto
            ? textoCompleto
            : `${textoCompleto.slice(0, limiteResumo).trimEnd()}...`;

        const inicial = textoExibido.charAt(0);
        const restanteTexto = textoExibido.slice(1);

        return (
          <article
            key={item.id ?? index}
            style={{
              ...styles.itemLinha,
              flexDirection: inverter ? "row-reverse" : "row",
            }}
          >
            <div style={styles.colunaFoto}>
              <div style={styles.circuloContainer}>
                <div
                  style={{
                    ...styles.haloCirculo,
                    backgroundColor: haloCor,
                    ...(inverter ? styles.haloEsquerda : styles.haloDireita),
                  }}
                />
                <div
                  style={{
                    ...styles.fotoCirculo,
                    backgroundImage: foto ? `url(${foto})` : "none",
                  }}
                />
              </div>
            </div>

            <div
              style={{
                ...styles.colunaTexto,
                alignItems: inverter ? "flex-end" : "flex-start",
                textAlign: inverter ? "right" : "left",
              }}
            >
              <h3 style={styles.nomeHistoria}>{nome}</h3>

              {textoExibido && (
                <p style={styles.textoCapitular}>
                  <span style={styles.capitular}>{inicial}</span>
                  {restanteTexto}
                </p>
              )}

              {temMaisTexto && (
                <button
                  type="button"
                  onClick={() => toggleHistoria(item.id ?? index)}
                  style={styles.linkLeiaMais}
                >
                  {estaAberto ? "Mostrar menos" : "Leia mais"}
                </button>
              )}
            </div>
          </article>
        );
      })}

      {memorias.length === 0 && (
        <p style={styles.emptyMessage}>
          Nenhuma memória caiçara disponível no momento.
        </p>
      )}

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
    </div>
  );
}

const styles = {
  timelineWrapper: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: "88px",
    width: "100%",
  },
  linhaPontilhada: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    borderLeft: "1px dashed rgba(125, 14, 17, 0.25)",
    pointerEvents: "none",
    zIndex: 0,
  },
  itemLinha: {
    position: "relative",
    zIndex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "48px",
  },
  colunaFoto: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  circuloContainer: {
    position: "relative",
    width: "240px",
    height: "240px",
  },
  haloCirculo: {
    position: "absolute",
    width: "236px",
    height: "236px",
    borderRadius: "50%",
    zIndex: 1,
  },
  haloDireita: {
    top: "8px",
    left: "12px",
  },
  haloEsquerda: {
    top: "8px",
    right: "12px",
  },
  fotoCirculo: {
    position: "relative",
    zIndex: 2,
    width: "236px",
    height: "236px",
    borderRadius: "50%",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundColor: "#e6dfd5",
  },
  colunaTexto: {
    flex: 1,
    maxWidth: "380px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  nomeHistoria: {
    margin: 0,
    fontSize: "21px",
    fontWeight: "700",
    color: "#7d0e11",
  },
  textoCapitular: {
    margin: 0,
    fontSize: "14px",
    lineHeight: "1.6",
    color: "#4a4542",
  },
  capitular: {
    float: "left",
    fontSize: "34px",
    lineHeight: "0.9",
    fontWeight: "700",
    color: "#2b2725",
    marginRight: "8px",
    marginTop: "2px",
  },
  linkLeiaMais: {
    background: "none",
    border: "none",
    borderBottom: "1px solid #7d0e11",
    padding: "0 0 2px 0",
    fontSize: "12px",
    fontWeight: "600",
    color: "#7d0e11",
    cursor: "pointer",
    fontFamily: "inherit",
  },
  emptyMessage: {
    color: "#6b7280",
    padding: "40px 20px",
    textAlign: "center",
  },
  paginationContainer: {
    marginTop: "20px",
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