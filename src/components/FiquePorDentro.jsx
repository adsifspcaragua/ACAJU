"use client";

import React, { useState, useEffect } from "react";

const NOTICIAS_PADRAO = [
  {
    id: 1,
    categoria: "Notícias",
    titulo: "ACAJU realiza mutirão de limpeza no Dia Internacional dos Oceanos",
    resumo:
      "A comunidade caiçara do Porto Novo se reuniu para recolher resíduos das margens do Rio Juqueriquerê e da praia da foz.",
    imagem: "/images/noticia-iguana.jpg",
    linkHref: "/noticias/mutirao-limpeza-oceanos",
  },
  {
    id: 2,
    categoria: "Mutirão",
    titulo: "Mutirão de plantio recupera mata ciliar às margens do Juqueriquerê",
    resumo:
      "Parceiros como RAPECCA, Coletivo Caiçara e Instituto Terra e Mar se uniram no replantio de espécies nativas de restinga e mangue.",
    imagem: "/images/noticia-mata-ciliar.jpg",
    linkHref: "/noticias/mutirao-plantio-mata-ciliar",
  },
  {
    id: 3,
    categoria: "Notícias",
    titulo: "Casa Caiçara Mini Museu abre as portas para visitação comunitária",
    resumo:
      "O projeto de museologia social da ACAJU inaugura novo espaço de memória e identidade no bairro Porto Novo, em Caraguatatuba.",
    imagem: "/images/noticia-mini-museu.jpg",
    linkHref: "/noticias/casa-caicara-mini-museu",
  },
  {
    id: 4,
    categoria: "Mutirão",
    titulo: "Mutirão une moradores na limpeza da praia e preservação costeira",
    resumo:
      "Voluntários e famílias caiçaras se reuniram para recolher resíduos e fortalecer o sentido de pertença ao território do Rio Juqueriquerê.",
    imagem: "/images/noticia-floresta.jpg",
    linkHref: "/noticias/mutirao-moradores-limpeza",
  },
];

export default function FiquePorDentro({
  noticias = NOTICIAS_PADRAO,
  linkTodasNoticias = "/noticias",
}) {
  const [startIndex, setStartIndex] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [hoveredMoreBtn, setHoveredMoreBtn] = useState(false);
  const [isCompactScreen, setIsCompactScreen] = useState(false);

  // Detecta tela dividida, tablet ou smartphone (<= 1024px)
  useEffect(() => {
    const checkViewport = () => {
      setIsCompactScreen(window.innerWidth <= 1024);
    };

    checkViewport();
    window.addEventListener("resize", checkViewport);
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  if (!noticias || noticias.length === 0) return null;

  // Define quantos cards são exibidos simultaneamente (3 no desktop, 1 ou 2 em telas menores)
  const visibleCount = Math.min(3, noticias.length);
  const maxStartIndex = Math.max(0, noticias.length - visibleCount);

  const canGoPrev = startIndex > 0;
  const canGoNext = startIndex < maxStartIndex;

  const handlePrev = () => {
    if (canGoPrev) setStartIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (canGoNext) setStartIndex((prev) => prev + 1);
  };

  const cardsVisiveis = noticias.slice(startIndex, startIndex + visibleCount);

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        {/* Título da Seção */}
        <h2 style={styles.sectionTitle}>Fique por dentro</h2>

        {/* Grid de Cards */}
        <div
          style={{
            ...styles.cardsGrid,
            flexDirection: isCompactScreen ? "column" : "row",
          }}
        >
          {cardsVisiveis.map((noticia, idx) => {
            const isFeatured = idx === 0;
            const isHovered = hoveredCard === noticia.id;
            const showReadMore = isHovered || isCompactScreen;

            return (
              <article
                key={noticia.id || idx}
                onMouseEnter={() => setHoveredCard(noticia.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  ...styles.card,
                  ...(isFeatured ? styles.cardFeatured : styles.cardRegular),
                  ...(isCompactScreen ? styles.cardCompact : {}),
                  transform: isHovered ? "translateY(-2px)" : "translateY(0)",
                  boxShadow: isHovered
                    ? "0 10px 24px rgba(0, 0, 0, 0.12)"
                    : "0 2px 6px rgba(0, 0, 0, 0.03)",
                }}
              >
                {/* Faixa vermelha superior */}
                <div style={styles.topBorder} />

                {/* Imagem com etiqueta de categoria no canto inferior direito */}
                <div
                  style={{
                    ...styles.imageWrapper,
                    height: isFeatured && !isCompactScreen ? "245px" : "150px",
                  }}
                >
                  <img
                    src={encodeURI(noticia.imagem)}
                    alt={noticia.titulo}
                    style={styles.image}
                  />
                  <span style={styles.categoryBadge}>{noticia.categoria}</span>
                </div>

                {/* Corpo do Card */}
                <div style={styles.cardBody}>
                  <div>
                    <h3
                      style={{
                        ...styles.cardTitle,
                        fontSize:
                          isFeatured && !isCompactScreen ? "20px" : "17px",
                      }}
                    >
                      {noticia.titulo}
                    </h3>

                    <p
                      style={{
                        ...styles.cardExcerpt,
                        ...(isFeatured && !isCompactScreen
                          ? styles.excerptFeatured
                          : styles.excerptRegular),
                      }}
                    >
                      {noticia.resumo}
                    </p>
                  </div>

                  {/* Botão Leia mais (aparece no hover no desktop ou fixo em tablet/mobile) */}
                  <div
                    style={{
                      ...styles.readMoreWrapper,
                      opacity: showReadMore ? 1 : 0,
                      transform: showReadMore
                        ? "translateY(0)"
                        : "translateY(4px)",
                      pointerEvents: showReadMore ? "auto" : "none",
                    }}
                  >
                    <a href={noticia.linkHref || "#"} style={styles.readMoreBtn}>
                      Leia mais →
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Rodapé da Seção: Botão à esquerda e Setas de navegação à direita */}
        <div style={styles.footerControls}>
          <a
            href={linkTodasNoticias}
            onMouseEnter={() => setHoveredMoreBtn(true)}
            onMouseLeave={() => setHoveredMoreBtn(false)}
            style={{
              ...styles.allNewsBtn,
              backgroundColor: hoveredMoreBtn ? "#690404" : "#8b0a0a",
            }}
          >
            Veja mais notícias
          </a>

          <div style={styles.arrowsGroup}>
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canGoPrev}
              aria-label="Notícia anterior"
              style={{
                ...styles.arrowBtn,
                backgroundColor: canGoPrev
                  ? "#8b0a0a"
                  : "rgba(139, 10, 10, 0.35)",
                cursor: canGoPrev ? "pointer" : "default",
              }}
            >
              ‹
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!canGoNext}
              aria-label="Próxima notícia"
              style={{
                ...styles.arrowBtn,
                backgroundColor: canGoNext
                  ? "#8b0a0a"
                  : "rgba(139, 10, 10, 0.35)",
                cursor: canGoNext ? "pointer" : "default",
              }}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    width: "100%",
    backgroundColor: "#f6f4f0",
    padding: "64px 24px 72px 24px",
    fontFamily: "'Poppins', sans-serif",
    boxSizing: "border-box",
  },
  container: {
    width: "100%",
    maxWidth: "1040px",
    margin: "0 auto",
  },
  sectionTitle: {
    textAlign: "center",
    color: "#2b2525",
    fontSize: "24px",
    fontWeight: "600",
    margin: "0 0 40px 0",
  },
  cardsGrid: {
    display: "flex",
    alignItems: "stretch",
    gap: "24px",
    width: "100%",
  },
  card: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    transition: "transform 0.25s ease, box-shadow 0.25s ease",
  },
  cardFeatured: {
    flex: "2 1 0%",
    backgroundColor: "#f6e5c3",
  },
  cardRegular: {
    flex: "1 1 0%",
    backgroundColor: "#ffffff",
  },
  cardCompact: {
    flex: "1 1 auto",
    width: "100%",
  },
  topBorder: {
    width: "100%",
    height: "5px",
    backgroundColor: "#8b0a0a",
    flexShrink: 0,
  },
  imageWrapper: {
    position: "relative",
    width: "100%",
    overflow: "hidden",
    backgroundColor: "#dcd8d0",
    flexShrink: 0,
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  categoryBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#8b0a0a",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "600",
    padding: "5px 12px",
    letterSpacing: "0.3px",
  },
  cardBody: {
    flex: 1,
    padding: "22px 24px 20px 24px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  cardTitle: {
    color: "#241e1e",
    fontWeight: "700",
    lineHeight: "1.35",
    margin: "0 0 12px 0",
  },
  cardExcerpt: {
    color: "#4a4343",
    fontSize: "13px",
    fontWeight: "400",
    lineHeight: "1.6",
    margin: 0,
    display: "-webkit-box",
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  },
  excerptFeatured: {
    WebkitLineClamp: 3,
  },
  excerptRegular: {
    WebkitLineClamp: 4,
  },
  readMoreWrapper: {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "16px",
    transition: "opacity 0.25s ease, transform 0.25s ease",
  },
  readMoreBtn: {
    backgroundColor: "#8b0a0a",
    color: "#ffffff",
    fontSize: "12px",
    fontWeight: "600",
    textDecoration: "none",
    padding: "8px 16px",
    borderRadius: "2px",
    display: "inline-flex",
    alignItems: "center",
  },
  footerControls: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "32px",
  },
  allNewsBtn: {
    backgroundColor: "#8b0a0a",
    color: "#ffffff",
    fontSize: "13px",
    fontWeight: "600",
    textDecoration: "none",
    padding: "11px 22px",
    borderRadius: "2px",
    transition: "background-color 0.25s ease",
  },
  arrowsGroup: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  arrowBtn: {
    width: "34px",
    height: "34px",
    border: "none",
    borderRadius: "2px",
    color: "#ffffff",
    fontSize: "18px",
    fontWeight: "600",
    lineHeight: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background-color 0.2s ease",
  },
};