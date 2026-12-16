import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import NavbarACAJU from "@/components/Navbar";
import prisma from "@/lib/prisma";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

const TIPOS_MUTIRAO = {
  LIMPEZA: "Mutirão de Limpeza",
  PLANTIO: "Mutirão de Plantio",
  OUTRO: "Mutirão",
};

export default async function MutiraoDetalhePage({ params }) {
  const { id } = await params;
  const mutirao = await prisma.mutirao.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      type: true,
      date: true,
      time: true,
      location: true,
      environment: true,
      coverImage: true,
      description: true,
    },
  });

  if (!mutirao) {
    notFound();
  }

  const tipoMutirao = TIPOS_MUTIRAO[mutirao.type] ?? "Mutirão";
  const dataFormatada = mutirao.date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const paginaAnterior =
    mutirao.type === "PLANTIO" ? "/mutirao/plantio" : "/mutirao/limpeza";

  return (
    <div className={styles.page}>
      <NavbarACAJU />

      <main className={styles.main}>
        <Link href={paginaAnterior} className={styles.backLink}>
          ← Voltar para Mutirões
        </Link>

        <article className={styles.card}>
          {mutirao.coverImage && (
            <Image
              className={styles.coverImage}
              src={mutirao.coverImage}
              alt={mutirao.name}
              width={1200}
              height={675}
              unoptimized
              priority
            />
          )}

          <div className={styles.cardContent}>
            <div className={styles.metadata}>
              <span className={styles.typeBadge}>{tipoMutirao}</span>
              <time className={styles.eventDate} dateTime={mutirao.date.toISOString()}>
                {dataFormatada}
              </time>
            </div>

            <h1 className={styles.title}>{mutirao.name}</h1>
            <p className={styles.description}>{mutirao.description}</p>

            <dl className={styles.eventDetails}>
              <div>
                <dt>Horário</dt>
                <dd>{mutirao.time}</dd>
              </div>
              <div>
                <dt>Local</dt>
                <dd>{mutirao.location}</dd>
              </div>
            </dl>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
