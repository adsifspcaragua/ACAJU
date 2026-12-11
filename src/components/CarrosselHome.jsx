"use client";

import React, { useState, useEffect } from "react";

const SLIDES_PADRAO = [
  {
    tag: "QUEM SOMOS",
    titulo: "Arrelá, primas! Arrelá, primos!",
    descricao:
      "Somos sonhadores. Sonhamos com uma sociedade mais justa e integrada com a natureza — espalhando os saberes caiçara para proteger e cuidar do território.",
    linkTexto: "Leia mais →",
    linkHref: "/quem-somos",
    imagem: "/images/banner-onda.jpg", // Substitua pelo caminho real da sua imagem
  },
  {
    tag: "RIO JUQUERIQUERÊ",
    titulo: "Vamos navegar?",
    descricao:
      "O Rio Juqueriquerê tem 13 km de comprimento, nasce da confluência dos rios Claro e Camburu e deságua no mar de Caraguatatuba. É nossa casa, nossa história.",
    linkTexto: "Leia mais →",
    linkHref: "/rio-juqueriquere",
    imagem: "/images/banner-iguana.jpg",
  },
  {
    tag: "MUTIRÃO",
    titulo: "Nossa luta é coletiva pelo cuidado do bem comum.",
    descricao:
      "A natureza é um bem coletivo. Lutar pela preservação do rio, do mangue, da praia, da mata e do mar é uma obrigação de todos, todas e todes.",
    linkTexto: "Leia mais →",
    linkHref: "/mutirao",
    imagem: "/images/banner-maos.jpg",
  },
  {
    tag: "CLIMA E TERRITÓRIO",
    titulo: "Pensar globalmente, agir localmente.",
    descricao:
      "As mudanças climáticas impactam diretamente o nosso lugar. Cuidar do território caiçara é também resistir à injustiça socioambiental e climática.",
    linkTexto: "Leia mais →",
    linkHref: "/clima-e-territorio",
    imagem: "/images/banner-clima.jpg",
  },
];

export default function CarrosselHome({ slides = SLIDES_PADRAO }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!slides || slides.length <= 1) return;

    // Transição automática a cada 3 segundos (3000ms)
    // Reinicia o timer sempre que currentIndex mudar (ex: clique nos indicadores)
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides, currentIndex]);

  if (!slides || slides.length === 0) return null;

  return (
    <section style={styles.container} aria-roledescription="carrossel">
      {/* Camada de Imagens de Fundo com transição suave */}
      {slides.map((slide, index) => (
        <div
          key={`bg-${index}`}
          style={{
            ...styles.background,
            backgroundImage: `url("${encodeURI(slide.imagem)}")`,
            opacity: index === currentIndex ? 1 : 0,
          }}
        />
      ))}

      {/* Overlay com degradê escuro/avermelhado na base e à esquerda igual às imagens */}
      <div style={styles.overlay} />

      {/* Camada de Conteúdo Centralizado */}
      <div style={styles.contentWrapper}>
        {slides.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={`content-${index}`}
              aria-hidden={!isActive}
              style={{
                ...styles.slideContent,
                opacity: isActive ? 1 : 0,
                transform: isActive ? "translateY(0)" : "translateY(10px)",
                pointerEvents: isActive ? "auto" : "none",
              }}
            >
              {/* Tag vermelha superior */}
              <span style={styles.tag}>{slide.tag}</span>

              {/* Título principal */}
              <h1 style={styles.title}>{slide.titulo}</h1>

              {/* Texto descritivo */}
              <p style={styles.description}>{slide.descricao}</p>

              {/* Link Leia mais */}
              <a href={slide.linkHref || "#"} style={styles.readMore}>
                {slide.linkTexto || "Leia mais →"}
              </a>
            </div>
          );
        })}
      </div>

      {/* Paginação inferior (ponto ativo alongado e inativos quadrados/pontilhados) */}
      <div style={styles.pagination} role="tablist" aria-label="Slides do carrossel">
        {slides.map((_, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={`dot-${index}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Ir para o slide ${index + 1}`}
              onClick={() => setCurrentIndex(index)}
              style={{
                ...styles.dot,
                ...(isActive ? styles.dotActive : styles.dotInactive),
              }}
            />
          );
        })}
      </div>
    </section>
  );
}

const styles = {
  container: {
    position: "relative",
    width: "100%",
    height: "520px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginTop: "70px",
    backgroundColor: "#2b0505",
    fontFamily: "'Poppins', sans-serif",
  },
  background: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    transition: "opacity 0.8s ease-in-out",
    zIndex: 1,
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(180deg, rgba(40, 5, 5, 0.25) 0%, rgba(116, 4, 5, 0.55) 65%, rgba(116, 4, 5, 0.92) 100%)",
    zIndex: 2,
  },
  contentWrapper: {
    position: "relative",
    zIndex: 3,
    width: "100%",
    maxWidth: "1040px",
    height: "100%",
    padding: "0 32px",
    display: "flex",
    alignItems: "center",
  },
  slideContent: {
    position: "absolute",
    maxWidth: "660px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    transition: "opacity 0.8s ease-in-out, transform 0.8s ease-in-out",
  },
  tag: {
    backgroundColor: "#c8232c",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "1.2px",
    textTransform: "uppercase",
    padding: "4px 10px",
    marginBottom: "18px",
    display: "inline-block",
  },
  title: {
    color: "#ffffff",
    fontSize: "clamp(32px, 4.5vw, 52px)",
    fontWeight: "400",
    lineHeight: "1.15",
    margin: "0 0 18px 0",
    letterSpacing: "-0.5px",
  },
  description: {
    color: "rgba(255, 255, 255, 0.9)",
    fontSize: "15px",
    fontWeight: "300",
    lineHeight: "1.6",
    margin: "0 0 22px 0",
    maxWidth: "560px",
  },
  readMore: {
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: "500",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    transition: "opacity 0.2s ease",
  },
  pagination: {
    position: "absolute",
    bottom: "24px",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 4,
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  dot: {
    height: "6px",
    border: "none",
    padding: 0,
    cursor: "pointer",
    transition: "all 0.4s ease-in-out",
  },
  dotActive: {
    width: "26px",
    backgroundColor: "#c8232c",
  },
  dotInactive: {
    width: "6px",
    backgroundColor: "rgba(255, 255, 255, 0.55)",
  },
};