"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import SideBarAdmin from "../../../components/SideBarAdmin";
import '@/app/admin/page.admin.css';
import CapaUpload from "@/components/CapaUpload";
import FormFeedback, {
  FormFieldError,
  getFieldError,
  getFieldStyle,
  getFirstFieldError,
} from "@/components/FormFeedback";
import { postMiniMuseuItemAction } from '@/actions/admActions';
import { mostrarToastSucesso } from '@/components/ToastSucesso';

export default function MiniMuseu() {
  const [state, formAction, isPending] = useActionState(postMiniMuseuItemAction, null);
  const formRef = useRef(null);
  const [uploadKey, setUploadKey] = useState(0);
  const errorAlertRef = useRef(null);
  const firstErrorRef = useRef(null);
  const firstErrorField = getFirstFieldError(state?.errors, ["title", "coverImage", "description"]);
  const titleError = getFieldError(state?.errors, "title");
  const coverImageError = getFieldError(state?.errors, "coverImage");
  const descriptionError = getFieldError(state?.errors, "description");

  useEffect(() => {
    if (!state?.success) return;
    formRef.current?.reset();
    setUploadKey((current) => current + 1);
    mostrarToastSucesso(state.message || "Item do Mini-Museu publicado com sucesso!");
  }, [state]);

  useEffect(() => {
    if (!state?.error && !state?.message && !state?.errors) return;
    (firstErrorRef.current ?? errorAlertRef.current)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, [state?.error, state?.errors, state?.message]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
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

        <form ref={formRef} style={styles.card} onSubmit={handleSubmit}>
          <div
            ref={firstErrorField === "title" ? firstErrorRef : null}
            style={styles.inputGroupFull}
          >
            <label htmlFor="museum-title" style={styles.label}>TÍTULO DO ITEM</label>
            <input
              id="museum-title"
              name="title"
              style={getFieldStyle(styles.input, titleError)}
              required
            />
            <FormFieldError error={titleError} />
          </div>

          <div
            ref={firstErrorField === "coverImage" ? firstErrorRef : null}
            style={styles.inputGroupFull}
          >
            <CapaUpload key={`museum-cover-${uploadKey}`} label="IMAGEM DO ITEM" error={coverImageError} />
          </div>

          <div
            ref={firstErrorField === "description" ? firstErrorRef : null}
            style={styles.inputGroupFull}
          >
            <label htmlFor="museum-description" style={styles.label}>DESCRIÇÃO</label>
            <textarea
              id="museum-description"
              name="description"
              style={getFieldStyle(styles.textarea, descriptionError)}
              required
            />
            <FormFieldError error={descriptionError} />
          </div>

          {state && (
            <div ref={errorAlertRef}>
              <FormFeedback state={state} />
            </div>
          )}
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
  textarea: {
    width: "100%",
    minHeight: "180px",
    padding: "14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "15px",
    color: "#374151",
    boxSizing: "border-box",
    fontFamily: "inherit",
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