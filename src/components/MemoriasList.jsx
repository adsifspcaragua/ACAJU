"use client";

import { useState } from "react";
import MemoriaCard from "./MemoriaCard";
import styles from "./MemoriasList.module.css";

const LIMITE_POR_PAGINA = 6;
const CORES_MEMORIAS = ["#4A0000", "#8B0000", "#7FA682", "#C9A7A7", "#F7E3BA", "#B8292F"];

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
    <div className={styles.timelineWrapper}>
      {memoriasPagina.length > 0 && (
        <div className={styles.timelineLine} />
      )}

      {memoriasPagina.map((item, index) => {
        const inverter = index % 2 === 1;
        const estaAberto = !!abertos[item.id];
        const corDestaque = CORES_MEMORIAS[index % CORES_MEMORIAS.length];

        return (
          <MemoriaCard
            key={item.id ?? index}
            memoria={item}
            inverter={inverter}
            corDestaque={corDestaque}
            estaAberto={estaAberto}
            onToggle={() => toggleHistoria(item.id ?? index)}
          />
        );
      })}

      {memorias.length === 0 && (
        <p className={styles.emptyMessage}>
          Nenhuma memória caiçara disponível no momento.
        </p>
      )}

      {totalPaginas > 1 && (
        <div className={styles.paginationContainer}>
          {paginaAtual > 0 && (
            <button
              type="button"
              className={styles.pageButton}
              onClick={() => irParaPagina(paginaAtual - 1)}
            >
              ← Página anterior
            </button>
          )}

          {paginaAtual < totalPaginas - 1 && (
            <button
              type="button"
              className={styles.pageButton}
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