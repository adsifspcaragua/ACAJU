"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import SideBarAdmin from "../../../components/SideBarAdmin";
import GaleriaUpload from "@/components/GaleriaUpload";  
import CapaUpload from "@/components/CapaUpload";
import '@/app/admin/page.admin.css';
import { postMemoriasCaicarasAction } from '@/actions/admActions';
import {
  adminFeedbackStyles,
  getFieldBorderStyle,
  getFieldError,
  getGeneralFormError,
  getUploadWrapperStyle,
  useAutoDismissSuccess,
} from "@/lib/adminFormUtils";

export default function MemoriasCaicaras() {
  const [state, formAction, isPending] = useActionState(postMemoriasCaicarasAction, null);
  const formRef = useRef(null);
  const [titleValue, setTitleValue] = useState("");
  const [contentValue, setContentValue] = useState("");
  const [sexoValue, setSexoValue] = useState("");
  const [legendaFotoValue, setLegendaFotoValue] = useState("");
  const [textoSecundarioValue, setTextoSecundarioValue] = useState("");
  const [videoUrlValue, setVideoUrlValue] = useState("");
  const [galeriaFotos, setGaleriaFotos] = useState([]);
  const [uploadKey, setUploadKey] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const [successMessage, setSuccessMessage] = useAutoDismissSuccess(
    state,
    "Memória publicada com sucesso!",
    () => {
      formRef.current?.reset();
      setTitleValue("");
      setContentValue("");
      setSexoValue("");
      setLegendaFotoValue("");
      setTextoSecundarioValue("");
      setVideoUrlValue("");
      setGaleriaFotos([]);
      setUploadKey((prev) => prev + 1);
    },
  );

  const titleError = getFieldError(state?.errors, ["title", "titulo"], ["title", "titulo", "título"]);
  const contentError = getFieldError(state?.errors, ["content", "conteudo", "conteúdo"], ["content", "conteudo", "conteúdo"]);
  const sexoError = getFieldError(state?.errors, ["sexo"], ["sexo"]);
  const legendaFotoError = getFieldError(state?.errors, ["legendaFoto"], ["legenda"]);
  const textoSecundarioError = getFieldError(state?.errors, ["textoSecundario"], ["texto secundário", "texto secundario"]);
  const coverError = getFieldError(
    state?.errors,
    ["coverImage", "capa", "cover", "cover_image"],
    ["capa", "cover", "imagem de capa"],
  );
  const videoError = getFieldError(state?.errors, ["videoUrl", "video", "vídeo", "video_url"], ["video", "vídeo", "youtube"]);
  const galleryError = getFieldError(
    state?.errors,
    ["galleryImages", "galeria", "gallery", "gallery_images"],
    ["galeria", "gallery", "adicionais"],
  );
  const generalError = getGeneralFormError(state);

  const handleSubmitWithFiles = (event) => {
    event.preventDefault();
    setSuccessMessage("");
    const formData = new FormData(event.currentTarget);
    galeriaFotos.forEach((file) => {
      formData.append('galleryImages', file);
    });
    startTransition(() => formAction(formData));
  };

  return (
    <div style={styles.container}>
      <SideBarAdmin />

      <main style={styles.mainContent}>

        <div style={styles.headerContainer}>
          <div style={styles.header}>
            <h1 style={styles.pageTitle}>Memórias Caiçaras</h1>
            <div style={styles.welcomeBadge}>BEM-VINDO, ADMINISTRADOR</div>
          </div>
        </div>

        <form ref={formRef} style={styles.card} onSubmit={handleSubmitWithFiles} noValidate>
          <div style={styles.inputGroupFull}>
            <label htmlFor="memory-title" style={styles.label}>TÍTULO DA MEMÓRIA / FIGURA HOMENAGEADA</label>
            <input 
              type="text" 
              id="memory-title"
              name="title"
              value={titleValue}
              onChange={(e) => setTitleValue(e.target.value)}
              placeholder="Ex: Histórias do Mestre Pescador..." 
              style={{ ...styles.input, ...getFieldBorderStyle(titleError) }}
              required
            />
            {titleError && <span style={styles.errorText}>{titleError}</span>}
          </div>

          <div style={styles.inputGroupFull}>
            <label htmlFor="memory-content" style={styles.label}>CONTEÚDO DA MEMÓRIA (TEXTO)</label>
            <textarea
              id="memory-content"
              name="content"
              value={contentValue}
              onChange={(e) => setContentValue(e.target.value)}
              style={{ ...styles.input, ...getFieldBorderStyle(contentError) }}
              required
            />
            {contentError && <span style={styles.errorText}>{contentError}</span>}
          </div>

          <div style={styles.inputGroupFull}>
            <label htmlFor="memory-sexo" style={styles.label}>SEXO</label>
            <select
              id="memory-sexo"
              name="sexo"
              value={sexoValue}
              onChange={(e) => setSexoValue(e.target.value)}
              style={{ ...styles.input, ...getFieldBorderStyle(sexoError) }}
            >
              <option value="">Não informado</option>
              <option value="M">Masculino</option>
              <option value="F">Feminino</option>
            </select>
            {sexoError && <span style={styles.errorText}>{sexoError}</span>}
          </div>

          <div style={styles.inputGroupFull}>
            <label htmlFor="memory-legenda-foto" style={styles.label}>LEGENDA DA FOTO (OPCIONAL)</label>
            <input
              type="text"
              id="memory-legenda-foto"
              name="legendaFoto"
              value={legendaFotoValue}
              onChange={(e) => setLegendaFotoValue(e.target.value)}
              placeholder="Ex: Barra do Juqueriquerê"
              style={{ ...styles.input, ...getFieldBorderStyle(legendaFotoError) }}
            />
            {legendaFotoError && <span style={styles.errorText}>{legendaFotoError}</span>}
          </div>

          <div style={styles.inputGroupFull}>
            <label htmlFor="memory-texto-secundario" style={styles.label}>TEXTO SECUNDÁRIO / CONTINUAÇÃO DA HISTÓRIA (OPCIONAL)</label>
            <textarea
              id="memory-texto-secundario"
              name="textoSecundario"
              rows={5}
              value={textoSecundarioValue}
              onChange={(e) => setTextoSecundarioValue(e.target.value)}
              style={{ ...styles.input, height: "auto", resize: "vertical", ...getFieldBorderStyle(textoSecundarioError) }}
            />
            {textoSecundarioError && <span style={styles.errorText}>{textoSecundarioError}</span>}
          </div>

          <div style={styles.row}>

            <div style={styles.inputGroupHalf}>
              <div style={getUploadWrapperStyle(coverError)}>
                {isMounted ? (
                  <CapaUpload 
                    key={`capa-${uploadKey}`}
                    label="IMAGEM DE CAPA" 
                    name="coverImage"
                  />
                ) : (
                  <div style={styles.inputGroupHalf}>
                    <span style={styles.label}>IMAGEM DE CAPA</span>
                    <div style={styles.loadingContainer}>
                      <span style={styles.loadingText}>Carregando...</span>
                    </div>
                  </div>
                )}
              </div>
              {coverError && <span style={styles.errorText}>{coverError}</span>}
            </div>

            <div style={styles.inputGroupHalf}>
              <label htmlFor="memory-video" style={styles.label}>VÍDEO (OPCIONAL)</label>
              <input 
                type="text" 
                id="memory-video"
                name="videoUrl"
                value={videoUrlValue}
                onChange={(e) => setVideoUrlValue(e.target.value)}
                placeholder="insira aqui seu link do youtube" 
                style={{ ...styles.input, ...getFieldBorderStyle(videoError) }}
              />
              {videoError && <span style={styles.errorText}>{videoError}</span>}
            </div>
          </div>

          <div style={styles.inputGroupFull}>
            <div style={getUploadWrapperStyle(galleryError)}>
              <GaleriaUpload 
                key={`galeria-${uploadKey}`}
                label="IMAGENS ADICIONAIS (GALERIA DA MEMÓRIA)"
                titulo="CLIQUE PARA SELECIONAR FOTOS ADICIONAIS"
                onChange={setGaleriaFotos}
              />
            </div>
            {galleryError && <span style={styles.errorText}>{galleryError}</span>}
          </div>

          {generalError && <div role="alert" style={styles.errorBanner}>{generalError}</div>}
          {successMessage && <div style={styles.successBanner}>{successMessage}</div>}

          <button type="submit" className="admin-submit-btn" disabled={isPending}>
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
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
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
    color: "#0c3110",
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
  loadingContainer: {
    display: "flex",
    alignItems: "center",
    width: "100%",
    height: "56px",
    padding: "0 14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    boxSizing: "border-box",
    backgroundColor: "#ffffff",
  },
  loadingText: {
    color: "#9ca3af",
    fontSize: "14px",
    fontFamily: "inherit",
  },
  ...adminFeedbackStyles,
  submitButton: {
    backgroundColor: "#085747",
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
