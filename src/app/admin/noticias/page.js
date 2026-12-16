"use client";

import { startTransition, useEffect, useRef, useState, useActionState } from "react";
import SideBarAdmin from "../../../components/SideBarAdmin";
import GaleriaUpload from "@/components/GaleriaUpload";
import CapaUpload from "@/components/CapaUpload";
import { postNewsActions } from "@/actions/admActions";
import "@/app/admin/page.admin.css";
import FormFeedback, {
  FormFieldError,
  getFieldError,
  getFieldStyle,
  getFirstFieldError,
} from "@/components/FormFeedback";
import { mostrarToastSucesso } from "@/components/ToastSucesso";

export default function PublicarNoticia() {
  const [state, formAction, isPending] = useActionState(postNewsActions, null);

  const formRef = useRef(null);
  const errorAlertRef = useRef(null);
  const firstErrorRef = useRef(null);
  const [titleValue, setTitleValue] = useState("");
  const [editorContent, setEditorContent] = useState("");
  const [videoUrlValue, setVideoUrlValue] = useState("");
  const [galeriaFotos, setGaleriaFotos] = useState([]);
  const [solicitarAnalise, setSolicitarAnalise] = useState(false);
  const [uploadKey, setUploadKey] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const fieldOrder = ["title", "content", "coverImage", "videoUrl", "galleryImages"];
  const firstErrorField = getFirstFieldError(state?.errors, fieldOrder);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (state?.success) return;
    if (!state?.error && !state?.message && !state?.errors) return;
    (firstErrorRef.current ?? errorAlertRef.current)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, [state?.error, state?.errors, state?.message, state?.success]);

  useEffect(() => {
    if (!state?.success) return;

    formRef.current?.reset();
    setTitleValue("");
    setEditorContent("");
    setVideoUrlValue("");
    setGaleriaFotos([]);
    setSolicitarAnalise(false);
    setUploadKey((prev) => prev + 1);
    mostrarToastSucesso(state.message || "Notícia publicada com sucesso!");
  }, [state]);

  const titleError = getFieldError(state?.errors, "title");
  const contentError = getFieldError(state?.errors, "content");
  const coverError = getFieldError(state?.errors, "coverImage");
  const videoError = getFieldError(state?.errors, "videoUrl");
  const galleryError = getFieldError(state?.errors, "galleryImages");

  const handleSubmitWithFiles = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    galeriaFotos.forEach((file) => {
      formData.append("galleryImages", file);
    });
    startTransition(() => formAction(formData));
  };

  return (
    <div style={styles.container}>
      <SideBarAdmin />

      <main style={styles.mainContent}>
        <div style={styles.headerContainer}>
          <div style={styles.header}>
            <h1 style={styles.pageTitle}>Gerenciar Notícias</h1>
            <div style={styles.welcomeBadge}>BEM-VINDO, ADMINISTRADOR</div>
          </div>
        </div>

        <form ref={formRef} style={styles.card} onSubmit={handleSubmitWithFiles}>
          {/* TÍTULO */}
          <div
            ref={firstErrorField === "title" ? firstErrorRef : null}
            style={styles.inputGroupFull}
          >
            <label htmlFor="title" style={styles.label}>
              TÍTULO DA NOTÍCIA
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={titleValue}
              onChange={(e) => setTitleValue(e.target.value)}
              placeholder="Ex: Resultado do último mutirão..."
              style={getFieldStyle(styles.input, titleError)}
              required
            />
            <FormFieldError error={titleError} />
          </div>

          {/* CONTEÚDO PRINCIPAL */}
          <div
            ref={firstErrorField === "content" ? firstErrorRef : null}
            style={styles.inputGroupFull}
          >
            <label htmlFor="content-input" style={styles.label}>
              CONTEÚDO PRINCIPAL
            </label>
            <textarea
              id="content-input"
              placeholder="Escreva o seu conteudo aqui..."
              value={editorContent}
              onChange={(e) => setEditorContent(e.target.value)}
              style={getFieldStyle({
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                fontSize: "15px",
                color: "#374151",
                outline: "none",
                padding: "14px",
                height: "200px",
                fontFamily: "inherit",
              }, contentError)}
            />
            <input value={editorContent} type="hidden" name="content" />
            <FormFieldError error={contentError} />
          </div>

          {/* ROW: CAPA E VÍDEO */}
          <div style={styles.row}>
            <div
              ref={firstErrorField === "coverImage" ? firstErrorRef : null}
              style={styles.inputGroupHalf}
            >
                {isMounted ? (
                  <CapaUpload
                    key={`capa-${uploadKey}`}
                    label="IMAGEM DE CAPA"
                    name="coverImage"
                    error={coverError}
                  />
                ) : (
                  <div style={styles.uploadContainer}>
                    <span style={styles.uploadText}>Carregando...</span>
                  </div>
                )}
            </div>

            <div
              ref={firstErrorField === "videoUrl" ? firstErrorRef : null}
              style={styles.inputGroupHalf}
            >
              <label htmlFor="videoUrl" style={styles.label}>
                VÍDEO (OPCIONAL)
              </label>
              <input
                type="text"
                name="videoUrl"
                id="videoUrl"
                value={videoUrlValue}
                onChange={(e) => setVideoUrlValue(e.target.value)}
                placeholder="insira aqui seu link do youtube"
                style={getFieldStyle(styles.input, videoError)}
              />
              <FormFieldError error={videoError} />
            </div>
          </div>

          {/* GALERIA DE FOTOS ADICIONAIS */}
          <div
            ref={firstErrorField === "galleryImages" ? firstErrorRef : null}
            style={styles.inputGroupFull}
          >
            <GaleriaUpload
              key={`galeria-${uploadKey}`}
              label="IMAGENS ADICIONAIS (GALERIA DA NOTÍCIA)"
              titulo="CLIQUE PARA SELECIONAR FOTOS ADICIONAIS"
              onChange={(files) => setGaleriaFotos(files)}
              error={galleryError}
            />
          </div>

          {/* SWITCH DE STATUS */}
          <div style={styles.switchContainer}>
            <button
              type="button"
              role="switch"
              aria-checked={solicitarAnalise}
              aria-label="Solicitar análise para aprovação"
              onClick={() => setSolicitarAnalise(!solicitarAnalise)}
              style={{
                ...styles.switchTrack,
                backgroundColor: solicitarAnalise ? "#5a0000" : "#e5e7eb",
              }}
            >
              <div
                style={{
                  ...styles.switchThumb,
                  transform: solicitarAnalise
                    ? "translateX(20px)"
                    : "translateX(0px)",
                }}
              />
            </button>

            <input
              type="hidden"
              name="requiresReview"
              value={solicitarAnalise ? "on" : "off"}
            />

            <span style={styles.switchLabel}>
              Solicitar análise para aprovação
            </span>
          </div>

          {state && !state.success && (
            <div ref={errorAlertRef}>
              <FormFeedback state={state} />
            </div>
          )}
          <button
            type="submit"
            className="admin-submit-btn"
            style={styles.submitButton}
            disabled={isPending}
          >
            {isPending ? "Publicando..." : "Publicar"}
          </button>
        </form>
      </main>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    width: "100vw",
    overflow: "hidden",
    margin: 0,
    backgroundColor: "transparent",
  },
  mainContent: {
    flexGrow: 1,
    overflowY: "auto",
    padding: "50px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginLeft: "300px",
  },
  headerContainer: {
    width: "100%",
    maxWidth: "950px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.25)",
    marginBottom: "40px",
    paddingBottom: "15px",
    boxSizing: "border-box",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    boxSizing: "border-box",
  },
  pageTitle: {
    color: "#ffffff",
    fontSize: "36px",
    fontWeight: "bold",
    margin: 0,
  },
  welcomeBadge: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    color: "#ffffff",
    padding: "10px 20px",
    borderRadius: "6px",
    fontSize: "13px",
    fontWeight: "bold",
    letterSpacing: "0.5px",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    padding: "50px",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    display: "flex",
    flexDirection: "column",
    gap: "28px",
    width: "100%",
    maxWidth: "950px",
    boxSizing: "border-box",
  },
  row: {
    display: "flex",
    gap: "28px",
    width: "100%",
    boxSizing: "border-box",
  },
  inputGroupFull: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "100%",
    boxSizing: "border-box",
  },
  inputGroupHalf: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    flex: 1,
    boxSizing: "border-box",
  },
  label: {
    color: "#6b0000",
    fontSize: "13px",
    fontWeight: "bold",
    letterSpacing: "0.5px",
    textTransform: "uppercase",
  },
  input: {
    width: "100%",
    height: "52px",
    padding: "14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "15px",
    color: "#374151",
    boxSizing: "border-box",
    outline: "none",
    fontFamily: "inherit",
  },
  uploadContainer: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    width: "100%",
    height: "52px",
    padding: "0 14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    boxSizing: "border-box",
    backgroundColor: "#ffffff",
  },
  uploadText: {
    color: "#9ca3af",
    fontSize: "14px",
  },
  switchContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  switchTrack: {
    width: "44px",
    height: "24px",
    borderRadius: "12px",
    padding: "2px",
    cursor: "pointer",
    transition: "background-color 0.2s",
    display: "flex",
    alignItems: "center",
  },
  switchThumb: {
    width: "20px",
    height: "20px",
    backgroundColor: "#ffffff",
    borderRadius: "50%",
    transition: "transform 0.2s",
    boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
  },
  switchLabel: {
    fontSize: "14px",
    color: "#374151",
    fontWeight: "500",
  },
  submitButton: {
    backgroundColor: "#5a0000",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    padding: "16px 36px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    alignSelf: "center",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    fontFamily: "inherit",
  },
};