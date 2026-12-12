"use client";

import React from "react";
import Link from "next/link";
import { FiAlertCircle, FiMail, FiMessageCircle } from "react-icons/fi";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Carrossel from "@/components/Carrossel";

const WHATSAPP_NUMBER_DIGITS = "5512997654321";
const WHATSAPP_PREFILLED_TEXT = encodeURIComponent(
  "Olá, gostaria de registrar um relato no Canal de Denúncias da ACAJU."
);

export default function CanalDeDenunciasPage() {
  const imagensBanner = [
    "/carrossel/contato.jpeg",
  ];

  return (
    <div style={styles.page}>
      <Navbar />

      <div className="carrossel-denuncias">
        <Carrossel title="Canal de Denúncias" images={imagensBanner} />
      </div>

      <style>{`
        /* Padrão geral */
        .carrossel-denuncias img {
          object-fit: cover !important;
        }

        /* =========================================================
           AJUSTE INDIVIDUAL: contato.jpeg
           - object-position: 0% (topo) | 50% (centro) | 100% (base)
           - scale / background-size: 1 (normal) | 0.9 / 90% (menos zoom)
           ========================================================= */
        .carrossel-denuncias img[src*="contato"] {
          object-fit: cover !important;
          object-position: center 70% !important;
          transform: scale(1) !important;
          background-color: #1a1a1a !important;
        }
        .carrossel-denuncias div[style*="contato.jpeg"] {
          background-size: 100% auto !important;
          background-repeat: no-repeat !important;
          background-position: center 70% !important;
          background-color: #1a1a1a !important;
        }

      `}</style>

      <main style={styles.main}>
        <div style={styles.container}>
          <div style={styles.introRow}>
            <div style={styles.introIconBox} aria-hidden="true">
              <FiAlertCircle size={18} color="#9f1d1d" />
            </div>
            <div>
              <h2 style={styles.introTitle}>Entre em contato</h2>
              <p style={styles.introText}>
                Para relatar crimes ambientais, ameaças ao território caiçara ou
                outras situações relacionadas à atuação da ACAJU, escolha um dos
                canais abaixo. Ao iniciar o contato, informe o que aconteceu, o
                local e, se possível, a data da ocorrência.
              </p>
            </div>
          </div>

          <div style={styles.cardsGrid}>
            <div style={styles.card}>
              <div style={styles.cardIconBadge} aria-hidden="true">
                <FiMail size={18} color="#ffffff" />
              </div>
              <h3 style={styles.cardTitle}>Enviar por e-mail</h3>
              <p style={styles.cardDetail}>contato@acajujuqueriquere.org.br</p>
              <a
                href="mailto:contato@acajujuqueriquere.org.br?subject=Canal%20de%20Den%C3%BAncias%20%E2%80%94%20ACAJU"
                style={styles.cardLink}
              >
                Abrir e-mail →
              </a>
            </div>

            <div style={styles.card}>
              <div style={styles.cardIconBadge} aria-hidden="true">
                <FiMessageCircle size={18} color="#ffffff" />
              </div>
              <h3 style={styles.cardTitle}>Falar pelo WhatsApp</h3>
              <p style={styles.cardDetail}>(12) 99765-4321</p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER_DIGITS}?text=${WHATSAPP_PREFILLED_TEXT}`}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.cardLink}
              >
                Iniciar conversa →
              </a>
            </div>
          </div>

          <div style={styles.noticeBox}>
            <p style={styles.noticeText}>
              Envie apenas as informações necessárias para que a equipe
              compreenda a ocorrência. Registros como fotos, vídeos ou
              documentos podem ser encaminhados diretamente durante o contato.
            </p>
            <Link href="/contato" style={styles.noticeLink}>
              Ver todos os canais de contato →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#f7f5ef",
    color: "#2b211e",
    fontFamily: "inherit",
    boxSizing: "border-box",
  },
  main: {
    flex: 1,
    width: "100%",
    padding: "56px 24px 80px",
    boxSizing: "border-box",
  },
  container: {
    width: "100%",
    maxWidth: "740px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  introRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "14px",
  },
  introIconBox: {
    width: "34px",
    height: "34px",
    minWidth: "34px",
    borderRadius: "6px",
    backgroundColor: "#f3e5df",
    border: "1px solid #e6cec4",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "2px",
  },
  introTitle: {
    margin: "0 0 8px",
    fontSize: "20px",
    fontWeight: "700",
    color: "#241916",
  },
  introText: {
    margin: 0,
    fontSize: "14px",
    lineHeight: 1.65,
    color: "#574b46",
  },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#ffffff",
    border: "1px solid #e5dfd5",
    borderRadius: "8px",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    boxSizing: "border-box",
  },
  cardIconBadge: {
    width: "36px",
    height: "36px",
    borderRadius: "6px",
    backgroundColor: "#8f0e0e",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "16px",
  },
  cardTitle: {
    margin: "0 0 6px",
    fontSize: "16px",
    fontWeight: "700",
    color: "#241916",
  },
  cardDetail: {
    margin: "0 0 18px",
    fontSize: "13px",
    color: "#6b5e58",
  },
  cardLink: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#8f0e0e",
    textDecoration: "none",
  },
  noticeBox: {
    backgroundColor: "#f4efe6",
    border: "1px solid #e5dfd5",
    borderLeft: "3px solid #8f0e0e",
    borderRadius: "4px",
    padding: "18px 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "12px",
    boxSizing: "border-box",
  },
  noticeText: {
    margin: 0,
    fontSize: "13px",
    lineHeight: 1.6,
    color: "#4e433e",
  },
  noticeLink: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#8f0e0e",
    textDecoration: "none",
  },
};