"use client";

import Image from "next/image";
import styles from "./MemoriasList.module.css";

export default function MemoriaCard({
  memoria,
  inverter,
  corDestaque,
  estaAberto,
  onToggle,
}) {
  const nome = memoria.title || memoria.nome || memoria.titulo || "";
  const textoCompleto = String(
    memoria.content ||
      memoria.conteudo ||
      memoria.historia ||
      memoria.resumo ||
      "",
  ).trim();
  const legendaFoto = String(memoria.legendaFoto || "").trim();
  const textoSecundario = String(memoria.textoSecundario || "").trim();
  const foto = memoria.coverImage || memoria.foto || memoria.imagem || "";
  const limiteResumo = 140;
  const temMaisTexto =
    textoCompleto.length > limiteResumo || Boolean(textoSecundario);
  const textoExibido =
    estaAberto || !temMaisTexto
      ? textoCompleto
      : `${textoCompleto.slice(0, limiteResumo).trimEnd()}...`;
  const inicial = textoExibido.charAt(0);
  const restanteTexto = textoExibido.slice(1);

  return (
    <article
      className={`${styles.memoryItem} ${
        inverter ? styles.memoryItemReverse : ""
      }`}
    >
      <div className={styles.photoColumn}>
        <div className={styles.circleContainer}>
          <div
            className={`${styles.haloCircle} ${
              inverter ? styles.haloLeft : styles.haloRight
            }`}
            style={{ backgroundColor: corDestaque }}
          />
          {foto ? (
            <Image
              className={styles.photo}
              src={foto}
              alt={`Memória de ${nome}`}
              width={236}
              height={236}
              unoptimized
            />
          ) : (
            <div
              className={`${styles.photo} ${styles.photoPlaceholder}`}
              role="img"
              aria-label={`Imagem não disponível para ${nome}`}
            />
          )}
          {legendaFoto && (
            <span className={styles.photoCaption}>{legendaFoto}</span>
          )}
        </div>
      </div>

      <div
        className={`${styles.textColumn} ${
          inverter ? styles.textRight : styles.textLeft
        }`}
      >
        <h3 className={styles.storyTitle}>{nome}</h3>

        {textoExibido && (
          <p className={styles.storyText}>
            <span className={styles.dropCap}>{inicial}</span>
            {restanteTexto}
          </p>
        )}
        {estaAberto && textoSecundario && (
          <p className={styles.secondaryText}>{textoSecundario}</p>
        )}

        {temMaisTexto && (
          <button
            type="button"
            onClick={onToggle}
            className={styles.readMore}
            aria-expanded={estaAberto}
          >
            {estaAberto ? "Mostrar menos" : "Leia mais"}
          </button>
        )}
      </div>
    </article>
  );
}
