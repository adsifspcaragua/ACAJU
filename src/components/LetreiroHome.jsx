"use client";

import React, { useState, useMemo } from "react";

const MENSAGENS_FALLBACK = [
  "HORÁRIO DE FUNCIONAMENTO: DAS 08:00 ATÉ AS 17:00",
  "STATUS ATUAL: ABERTO PARA VISITAÇÃO",
  "OBSERVAÇÕES: VENHA COM HORA MARCADA",
];

export default function LetreiroHome({
  mensagens = [],
  separador = "  |  ",
  segundosPorItem = 7,
}) {
  const [isPaused, setIsPaused] = useState(false);

  // Filtra, limpa espaços extras e une todas as strings do backend em uma única linha
  const { linhaUnica, quantidadeItens } = useMemo(() => {
    const listaOrigem =
      Array.isArray(mensagens) && mensagens.length > 0
        ? mensagens
        : MENSAGENS_FALLBACK;

    const itensLimpos = listaOrigem
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter((texto) => texto.length > 0);

    return {
      linhaUnica: itensLimpos.join(separador),
      quantidadeItens: Math.max(1, itensLimpos.length),
    };
  }, [mensagens, separador]);

  if (!linhaUnica) return null;

  // Mantém a velocidade mediana constante independente de quantas strings vierem do backend
  // (7 segundos proporcionais por trecho, garantindo leitura confortável)
  const duracaoTotal = Math.max(7, quantidadeItens * (segundosPorItem / 1.5));

  return (
    <section
      style={styles.container}
      aria-label="Avisos e informações institucionais"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <style>{`
        @keyframes letreiroAcajuScroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>

      <div
        style={{
          ...styles.track,
          animation: `letreiroAcajuScroll ${duracaoTotal}s linear infinite`,
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        {/* Bloco 1: Linha única gerada a partir do array do backend */}
        <div style={styles.group}>
          <span style={styles.messageText}>{linhaUnica}</span>
        </div>

        {/* Bloco 2: Cópia espelhada para retorno contínuo ao início sem cortes */}
        <div style={styles.group} aria-hidden="true">
          <span style={styles.messageText}>{linhaUnica}</span>
        </div>
      </div>
    </section>
  );
}

const styles = {
  container: {
    width: "100%",
    backgroundColor: "#f7f3ed",
    borderTop: "1px solid #ebe4da",
    borderBottom: "1px solid #ebe4da",
    padding: "16px 0",
    overflow: "hidden",
    whiteSpace: "nowrap",
    position: "relative",
    boxSizing: "border-box",
    fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
  },
  track: {
    display: "inline-flex",
    width: "max-content",
    willChange: "transform",
  },
  group: {
    display: "inline-flex",
    alignItems: "center",
  },
  messageText: {
    color: "#8b0a0a",
    fontSize: "12.5px",
    fontWeight: "600",
    letterSpacing: "1.8px",
    textTransform: "uppercase",
    paddingRight: "72px",
    display: "inline-block",
  },
};