"use client";

import Link from "next/link";

export default function CardPublicacao({ item, basePath = "/noticias" }) {
  const {
    id = "",
    title = "",
    content = "",
    coverImage = "",
  } = item || {};

  return (
    <>
      <article style={styles.card} className="card-publicacao">
        <div style={styles.imageWrapper} className="card-publicacao-img-wrapper">
          {coverImage ? (
            <img src={coverImage} alt={title} style={styles.image} />
          ) : (
            <div style={styles.imagePlaceholder} />
          )}
          <span style={styles.categoryBadge}>Notícias</span>
        </div>

        <div style={styles.contentWrapper}>
          <h3 style={styles.title}>{title}</h3>

          <p style={styles.description}>{content}</p>

          <Link href={`${basePath}/${id}`} style={styles.button}>
            Leia mais →
          </Link>
        </div>
      </article>

      <style jsx>{`
        @media (max-width: 768px) {
          .card-publicacao {
            flex-direction: column !important;
            height: auto !important;
          }
          .card-publicacao-img-wrapper {
            width: 100% !important;
            min-width: 100% !important;
            height: 220px !important;
          }
        }
      `}</style>
    </>
  );
}

const styles = {
  card: {
    display: "flex",
    flexDirection: "row",
    backgroundColor: "#ffffff",
    overflow: "hidden",
    width: "100%",
    maxWidth: "950px",
    height: "240px",
    border: "1px solid #f0f0f0",
    boxSizing: "border-box",
  },
  imageWrapper: {
    width: "340px",
    minWidth: "340px",
    height: "100%",
    flexShrink: 0,
    backgroundColor: "#e5e7eb",
    position: "relative",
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
    backgroundColor: "#d1d5db",
  },
  categoryBadge: {
    position: "absolute",
    right: "12px",
    bottom: "12px",
    backgroundColor: "#740405",
    color: "#ffffff",
    padding: "5px 10px",
    fontSize: "11px",
    fontWeight: "700",
  },
  contentWrapper: {
    padding: "24px 36px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "flex-start",
    flex: 1,
    minWidth: 0,
    gap: "12px",
    boxSizing: "border-box",
  },
  title: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#111827",
    margin: 0,
    lineHeight: "1.3",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  },
  description: {
    fontSize: "14px",
    color: "#6b7280",
    lineHeight: "1.6",
    margin: 0,
    display: "-webkit-box",
    WebkitLineClamp: 3,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
  },
  button: {
    backgroundColor: "#420008",
    color: "#ffffff",
    padding: "10px 22px",
    fontSize: "13px",
    fontWeight: "600",
    textDecoration: "none",
    display: "inline-block",
    marginTop: "4px",
  },
};