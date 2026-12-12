"use client";

import React from "react";

export default function AcervoList({ itens = [] }) {
  return (
    <div style={styles.grid}>
      {itens.map((item) => {
        const imgSrc = item.imageUrl || item.coverImage || item.imagem;

        return (
          <article key={item.id} style={styles.card}>
            <div style={styles.imageWrapper}>
              {imgSrc ? (
                <img
                  src={imgSrc}
                  alt={item.title || "Item do acervo"}
                  style={styles.image}
                />
              ) : (
                <div style={styles.imagePlaceholder}>Sem imagem</div>
              )}
            </div>

            <div style={styles.cardBody}>
              <h3 style={styles.cardTitle}>{item.title}</h3>

              <p style={styles.cardDescription}>
                {item.description || "Sem descrição disponível."}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

const styles = {
  grid: {
    width: "100%",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "28px",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.06)",
    border: "1px solid #ece8e1",
    display: "flex",
    flexDirection: "column",
  },
  imageWrapper: {
    width: "100%",
    height: "220px",
    backgroundColor: "#e8e4dc",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center",
    display: "block",
  },
  imagePlaceholder: {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#888888",
    fontSize: "14px",
  },
  cardBody: {
    padding: "20px 22px 24px 22px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    flexGrow: 1,
  },
  cardTitle: {
    fontSize: "19px",
    fontWeight: "700",
    color: "#222222",
    margin: 0,
    fontFamily: "'Poppins', 'Inter', sans-serif",
  },
  cardDescription: {
    fontSize: "14px",
    lineHeight: "1.6",
    color: "#555555",
    margin: 0,
    whiteSpace: "pre-line",
  },
};