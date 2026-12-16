import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import NavbarACAJU from "@/components/Navbar";
import prisma from "@/lib/prisma";
import NoticiaGaleria from "./NoticiaGaleria";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

function getYoutubeEmbedUrl(videoUrl) {
  if (!videoUrl) return null;

  try {
    const url = new URL(videoUrl);
    const hostname = url.hostname.toLowerCase().replace(/^www\./, "");
    let videoId = null;

    if (hostname === "youtu.be") {
      videoId = url.pathname.split("/").filter(Boolean)[0];
    } else if (
      hostname === "youtube.com" ||
      hostname === "m.youtube.com" ||
      hostname === "youtube-nocookie.com"
    ) {
      if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v");
      } else {
        videoId = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] ?? null;
      }
    }

    return /^[A-Za-z0-9_-]{11}$/.test(videoId ?? "")
      ? `https://www.youtube-nocookie.com/embed/${videoId}`
      : null;
  } catch {
    return null;
  }
}

export default async function NoticiaDetalhePage({ params }) {
  const { id } = await params;
  const noticia = await prisma.news.findFirst({
    where: {
      id,
      status: "APPROVED",
    },
    include: {
      images: {
        orderBy: { createdAt: "asc" },
        select: { id: true, url: true },
      },
    },
  });

  if (!noticia) {
    notFound();
  }

  const dataPublicacao = noticia.createdAt.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const videoEmbedUrl = getYoutubeEmbedUrl(noticia.videoUrl);

  return (
    <div className={styles.page}>
      <NavbarACAJU />

      <main className={styles.main}>
        <Link href="/noticias" className={styles.backLink}>
          ← Voltar para Notícias
        </Link>

        <div className={styles.metadata}>
          <span className={styles.categoryBadge}>NOTÍCIAS</span>
          <time className={styles.date} dateTime={noticia.createdAt.toISOString()}>
            {dataPublicacao}
          </time>
        </div>

        <h1 className={styles.title}>{noticia.title}</h1>

        {noticia.coverImage && (
          <Image
            className={styles.coverImage}
            src={noticia.coverImage}
            alt={noticia.title}
            width={1200}
            height={675}
            unoptimized
            priority
          />
        )}

        <article className={styles.body}>{noticia.content}</article>

        {noticia.images.length > 0 && (
          <NoticiaGaleria images={noticia.images} title={noticia.title} />
        )}

        {videoEmbedUrl && (
          <section className={styles.videoSection} aria-labelledby="video-title">
            <p className={styles.sectionEyebrow}>ASSISTA</p>
            <h2 id="video-title" className={styles.sectionTitle}>
              Vídeo da notícia
            </h2>
            <div className={styles.videoFrame}>
              <iframe
                src={videoEmbedUrl}
                title={`Vídeo da notícia: ${noticia.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
