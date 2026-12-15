import React from "react";
import prisma from "@/lib/prisma";
import NavbarACAJU from "@/components/Navbar";
import Footer from "@/components/Footer";
import Carrossel from "@/components/Carrossel";

export const dynamic = "force-dynamic";

function resolveExternalUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("/")) {
    return trimmed;
  }

  const normalized = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(normalized);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }

    // Converte links do Google Drive no formato /file/d/<ID>/view para /preview
    const driveFileMatch = parsed.pathname.match(/\/file\/d\/([^/]+)/);
    if (parsed.hostname.includes("drive.google.com") && driveFileMatch?.[1]) {
      return `https://drive.google.com/file/d/${driveFileMatch[1]}/preview`;
    }

    // Converte links do Google Drive no formato /open?id=<ID> para visualização/download
    const driveId = parsed.searchParams.get("id");
    if (parsed.hostname.includes("drive.google.com") && driveId) {
      return `https://drive.google.com/uc?export=download&id=${driveId}`;
    }

    return parsed.toString();
  } catch {
    return null;
  }
}

export default async function ProjetosPage() {
  const projects = await prisma.project.findMany({
    where: { status: "APPROVED" },
    orderBy: { createdAt: "desc" },
    include: {
      images: true,
    },
  });

  const imagensBanner = [
    "/carrossel/acervo1.jpeg",
    "/carrossel/acervo4.jpeg",
  ];

  return (
    <div style={styles.container}>
      <NavbarACAJU />

      <div className="carrossel-projetos">
        <Carrossel title="Projetos" images={imagensBanner} />
      </div>

      <style>{`
        .carrossel-projetos img {
          object-fit: cover !important;
        }

        .projetos-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px;
        }

        @media (max-width: 768px) {
          .projetos-grid {
            grid-template-columns: 1fr;
          }
        }

        .projeto-link-btn:hover {
          opacity: 0.88;
        }
      `}</style>

      <main style={styles.mainContent}>
        <header style={styles.introHeader}>
          <h2 style={styles.introTitle}>
            Projetos da ACAJU para fortalecer a cultura caiçara e cuidar do nosso território.
          </h2>
          <p style={styles.introParagraph}>
            Os projetos da ACAJU reúnem iniciativas culturais, ambientais e
            comunitárias voltadas à preservação da identidade caiçara, à
            educação ambiental e ao fortalecimento dos vínculos locais. Cada
            ação é planejada em conjunto com a comunidade para gerar impacto
            positivo e duradouro na região.
          </p>
          <div style={styles.introNote}>
            Em breve, nossos projetos em andamento e realizações estarão
            disponíveis aqui.
          </div>
        </header>

        {projects.length > 0 && (
          <section style={styles.projectsSection}>
            <div style={styles.sectionHeader}>
              <h2 style={styles.sectionTitle}>Nossos Projetos</h2>
              <div style={styles.sectionLine} />
            </div>

            <div className="projetos-grid">
              {projects.map((project) => {
                const safePdfUrl = resolveExternalUrl(project.pdfUrl);
                const safeVideoUrl = resolveExternalUrl(project.videoUrl);

                return (
                  <article key={project.id} style={styles.card}>
                    {project.coverImage && (
                      <div style={styles.cardImageWrapper}>
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          style={styles.cardImage}
                        />
                      </div>
                    )}

                    <div style={styles.cardBody}>
                      <h3 style={styles.cardTitle}>{project.title}</h3>

                      <div style={styles.metaBlock}>
                        {project.coordinator && (
                          <p style={styles.metaRow}>
                            <span style={styles.metaLabel}>Coordenador: </span>
                            {project.coordinator}
                          </p>
                        )}
                        {project.objective && (
                          <p style={styles.metaRow}>
                            <span style={styles.metaLabel}>Objetivo: </span>
                            {project.objective}
                          </p>
                        )}
                      </div>

                      {project.bodyContent && (
                        <p style={styles.description}>{project.bodyContent}</p>
                      )}

                      {(safePdfUrl || safeVideoUrl) && (
                        <div style={styles.linksContainer}>
                          {safePdfUrl && (
                            <a
                              href={safePdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="projeto-link-btn"
                              style={{ ...styles.linkButton, ...styles.pdfButton }}
                            >
                              Acessar PDF
                            </a>
                          )}

                          {safeVideoUrl && (
                            <a
                              href={safeVideoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="projeto-link-btn"
                              style={{ ...styles.linkButton, ...styles.videoButton }}
                            >
                              Assistir Vídeo
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

const styles = {
  container: {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#f8f4ef",
    display: "flex",
    flexDirection: "column",
    color: "#3a3532",
  },
  mainContent: {
    width: "100%",
    maxWidth: "960px",
    margin: "0 auto",
    padding: "70px 24px 90px 24px",
    boxSizing: "border-box",
    flexGrow: 1,
  },
  introHeader: {
    maxWidth: "640px",
    margin: "0 auto 72px auto",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  introTitle: {
    margin: 0,
    fontSize: "24px",
    lineHeight: "1.4",
    fontWeight: "600",
    color: "#740405",
  },
  introParagraph: {
    margin: 0,
    fontSize: "15px",
    lineHeight: "1.65",
    color: "#4a4542",
  },
  introNote: {
    borderLeft: "2px solid #740405",
    paddingLeft: "16px",
    fontSize: "13px",
    lineHeight: "1.6",
    color: "#6a635f",
  },
  projectsSection: {
    width: "100%",
  },
  sectionHeader: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    marginBottom: "32px",
  },
  sectionTitle: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "600",
    color: "#740405",
    whiteSpace: "nowrap",
  },
  sectionLine: {
    flexGrow: 1,
    height: "1px",
    backgroundColor: "#d6cec6",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "6px",
    overflow: "hidden",
    border: "1px solid #e6dfd7",
    boxShadow: "0 4px 14px rgba(0, 0, 0, 0.04)",
    display: "flex",
    flexDirection: "column",
  },
  cardImageWrapper: {
    width: "100%",
    height: "230px",
    overflow: "hidden",
    backgroundColor: "#e6dfd7",
  },
  cardImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  cardBody: {
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    gap: "12px",
  },
  cardTitle: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "600",
    color: "#740405",
    lineHeight: "1.35",
  },
  metaBlock: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    fontSize: "14px",
    color: "#4a4542",
    lineHeight: "1.5",
  },
  metaRow: {
    margin: 0,
  },
  metaLabel: {
    fontWeight: "600",
    color: "#3a3532",
  },
  description: {
    margin: "4px 0 0 0",
    fontSize: "15px",
    lineHeight: "1.65",
    color: "#4a4542",
    whiteSpace: "pre-line",
    flexGrow: 1,
  },
  linksContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "14px",
    paddingTop: "14px",
    borderTop: "1px solid #efe9e2",
  },
  linkButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "9px 16px",
    borderRadius: "3px",
    fontSize: "13px",
    fontWeight: "600",
    textDecoration: "none",
    transition: "opacity 0.2s ease",
  },
  pdfButton: {
    backgroundColor: "#740405",
    color: "#ffffff",
  },
  videoButton: {
    backgroundColor: "#fdf2f2",
    color: "#740405",
    border: "1px solid #f3d2d2",
  },
};