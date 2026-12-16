"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import SideBarAdmin from "../../../components/SideBarAdmin";
import '@/app/admin/page.admin.css';
import CapaUpload from "@/components/CapaUpload";
import { postMiniMuseuItemAction } from '@/actions/admActions';
import {
  adminFeedbackStyles,
  getFieldBorderStyle,
  getFieldError,
  getGeneralFormError,
  getUploadWrapperStyle,
  useAutoDismissSuccess,
} from "@/lib/adminFormUtils";

export default function MiniMuseu() {
  const [state, formAction, isPending] = useActionState(postMiniMuseuItemAction, null);
  const formRef = useRef(null);
  const [titleValue, setTitleValue] = useState("");
  const [descriptionValue, setDescriptionValue] = useState("");
  const [uploadKey, setUploadKey] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const [successMessage, setSuccessMessage] = useAutoDismissSuccess(
    state,
    "Item do Mini-Museu publicado com sucesso!",
    () => {
      formRef.current?.reset();
      setTitleValue("");
      setDescriptionValue("");
      setUploadKey((prev) => prev + 1);
    },
  );

  const titleError = getFieldError(state?.errors, ["title", "titulo"], ["title", "titulo", "título"]);
  const coverError = getFieldError(
    state?.errors,
    ["coverImage", "capa", "cover", "imageUrl"],
    ["capa", "cover", "imagem"],
  );
  const descriptionError = getFieldError(
    state?.errors,
    ["description", "descricao", "descrição"],
    ["description", "descricao", "descrição"],
  );
  const generalError = getGeneralFormError(state);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSuccessMessage("");
    startTransition(() => formAction(new FormData(event.currentTarget)));
  };

  return (
    <div style={styles.container}>
      <SideBarAdmin />

      <main style={styles.mainContent}>

        <div style={styles.headerContainer}>
          <div style={styles.header}>
            <h1 style={styles.pageTitle}>Mini-Museu</h1>
            <div style={styles.welcomeBadge}>BEM-VINDO, ADMINISTRADOR</div>
          </div>
        </div>

        <form ref={formRef} style={styles.card} onSubmit={handleSubmit} noValidate>
          <div style={styles.inputGroupFull}>
            <label htmlFor="museum-title" style={styles.label}>TÍTULO DO ITEM</label>
            <input
              id="museum-title"
              name="title"
              value={titleValue}
              onChange={(e) => setTitleValue(e.target.value)}
              style={{ ...styles.input, ...getFieldBorderStyle(titleError) }}
              required
            />
            {titleError && <span style={styles.errorText}>{titleError}</span>}
          </div>

          <div style={styles.inputGroupFull}>
            <div style={getUploadWrapperStyle(coverError)}>
              {isMounted ? (
                <CapaUpload
                  key={`capa-${uploadKey}`}
                  label="IMAGEM DO ITEM"
                  name="coverImage"
                />
              ) : (
                <div style={styles.inputGroupFull}>
                  <span style={styles.label}>IMAGEM DO ITEM</span>
                  <div style={styles.loadingContainer}>
                    <span style={styles.loadingText}>Carregando...</span>
                  </div>
                </div>
              )}
            </div>
            {coverError && <span style={styles.errorText}>{coverError}</span>}
          </div>

          <div style={styles.inputGroupFull}>
            <label htmlFor="museum-description" style={styles.label}>DESCRIÇÃO</label>
            <textarea
              id="museum-description"
              name="description"
              value={descriptionValue}
              onChange={(e) => setDescriptionValue(e.target.value)}
              style={{ ...styles.textarea, ...getFieldBorderStyle(descriptionError) }}
              required
            />
            {descriptionError && <span style={styles.errorText}>{descriptionError}</span>}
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
  inputGroupFull: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "100%",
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
  textarea: {
    width: "100%",
    minHeight: "180px",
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
    height: "52px",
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