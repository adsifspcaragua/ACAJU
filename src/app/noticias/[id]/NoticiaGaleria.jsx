"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

export default function NoticiaGaleria({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images?.length) return null;

  const showImage = (index) => {
    setActiveIndex((index + images.length) % images.length);
  };

  const activeImage = images[activeIndex];

  return (
    <section className={styles.gallery} aria-labelledby="gallery-title">
      <h2 id="gallery-title" className={styles.sectionTitle}>
        Galeria da notícia
      </h2>
      <div className={styles.galleryFrame}>
        <Image
          className={styles.galleryImage}
          src={activeImage.url}
          alt={`${title} — foto ${activeIndex + 1}`}
          width={1200}
          height={800}
          unoptimized
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              className={`${styles.galleryArrow} ${styles.galleryPrevious}`}
              onClick={() => showImage(activeIndex - 1)}
              aria-label="Foto anterior"
            >
              ‹
            </button>
            <button
              type="button"
              className={`${styles.galleryArrow} ${styles.galleryNext}`}
              onClick={() => showImage(activeIndex + 1)}
              aria-label="Próxima foto"
            >
              ›
            </button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <nav
          className={styles.galleryDots}
          aria-label="Selecionar foto da galeria"
        >
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              className={`${styles.galleryDot} ${
                index === activeIndex ? styles.galleryDotActive : ""
              }`}
              onClick={() => showImage(index)}
              aria-label={`Ver foto ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
            />
          ))}
        </nav>
      )}
    </section>
  );
}
