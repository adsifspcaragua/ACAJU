"use client";

import { startTransition, useEffect, useRef, useState } from "react";
import SideBarAdmin from "../../../components/SideBarAdmin";
import '@/app/admin/page.admin.css';
import CapaUpload from "@/components/CapaUpload";
import FormFeedback, {
  FormFieldError,
  getFieldError,
  getFieldStyle,
  getFirstFieldError,
} from "@/components/FormFeedback";

import { useActionState } from 'react';
import { postMutiraoAction } from '@/actions/admActions';
import { mostrarToastSucesso } from '@/components/ToastSucesso';

export default function GerenciarMultiroes() {
  const [state, formAction, isPending] = useActionState(postMutiraoAction, null);

  const [isMounted, setIsMounted] = useState(false);
  const [uploadKey, setUploadKey] = useState(0);
  const formRef = useRef(null);
  const errorAlertRef = useRef(null);
  const firstErrorRef = useRef(null);
  const fieldOrder = ["name", "type", "date", "time", "location", "environment", "coverImage", "description"];
  const firstErrorField = getFirstFieldError(state?.errors, fieldOrder);
  const nameError = getFieldError(state?.errors, "name");
  const typeError = getFieldError(state?.errors, "type");
  const dateError = getFieldError(state?.errors, "date");
  const timeError = getFieldError(state?.errors, "time");
  const locationError = getFieldError(state?.errors, "location");
  const environmentError = getFieldError(state?.errors, "environment");
  const coverImageError = getFieldError(state?.errors, "coverImage");
  const descriptionError = getFieldError(state?.errors, "description");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!state?.success) return;
    formRef.current?.reset();
    setUploadKey((current) => current + 1);
    mostrarToastSucesso(state.message || "Mutirão publicado com sucesso!");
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
    startTransition(() => formAction(new FormData(event.currentTarget)));
  };

  return (
    <div style={styles.container}>
      <SideBarAdmin />

      <main style={styles.mainContent}>

        <div style={styles.headerContainer}>
          <div style={styles.header}>
            <h1 style={styles.pageTitle}>Gerenciar Mutirões</h1>
            <div style={styles.welcomeBadge}>BEM-VINDO, ADMINISTRADOR</div>
          </div>
        </div>

        <form ref={formRef} style={styles.card} onSubmit={handleSubmit}>
          <div
            ref={firstErrorField === "name" ? firstErrorRef : null}
            style={styles.inputGroupFull}
          >
            <label htmlFor="mutirao-name" style={styles.label}>NOME DO MUTIRÃO</label>
            <input
              type="text"
              id="mutirao-name"
              name="name"
              placeholder="Ex: Limpeza da Foz do Rio Juqueriquerê 2026"
              style={getFieldStyle(styles.input, nameError)}
              required
            />
            <FormFieldError error={nameError} />
          </div>

          <div style={styles.row}>
            <div
              ref={firstErrorField === "type" ? firstErrorRef : null}
              style={styles.inputGroupHalf}
            >
              <label htmlFor="mutirao-type" style={styles.label}>TIPO DE MUTIRÃO</label>
              <select
                id="mutirao-type"
                style={getFieldStyle(styles.select, typeError)}
                name="type"
                required
              >
                <option value="">Selecione uma opção...</option>
                <option value="limpeza">Limpeza</option>
                <option value="plantio">Plantio</option>
                <option value="outro">Outro</option>
              </select>
              <FormFieldError error={typeError} />
            </div>

            <div
              ref={firstErrorField === "date" ? firstErrorRef : null}
              style={styles.inputGroupHalf}
            >
              <label htmlFor="mutirao-date" style={styles.label}>DATA</label>
              <input
                id="mutirao-date"
                type="date"
                name="date"
                min="2020-01-01"
                max="2099-12-31"
                style={getFieldStyle(styles.input, dateError)}
                required
              />
              <FormFieldError error={dateError} />
            </div>
          </div>

          <div style={styles.row}>
          <div
            ref={firstErrorField === "time" ? firstErrorRef : null}
            style={styles.inputGroupHalf}
          >
              <label htmlFor="mutirao-time" style={styles.label}>HORÁRIO</label>
              <input
                id="mutirao-time"
                type="time"
                name="time"
                defaultValue="07:00"
                style={getFieldStyle(styles.input, timeError)}
                required
              />
              <FormFieldError error={timeError} />
            </div>

            <div
              ref={firstErrorField === "location" ? firstErrorRef : null}
              style={styles.inputGroupHalf}
            >
              <label htmlFor="mutirao-location" style={styles.label}>LOCAL</label>
              <input
                id="mutirao-location"
                type="text"
                name="location"
                placeholder="Ex: Praia das Palmeiras ou Sede..."
                style={getFieldStyle(styles.input, locationError)}
                required
              />
              <FormFieldError error={locationError} />
            </div>
          </div>

          <div
            ref={firstErrorField === "environment" ? firstErrorRef : null}
            style={styles.inputGroupFull}
          >
            <label htmlFor="mutirao-environment" style={styles.label}>AMBIENTE DO LOCAL</label>
            <select
              id="mutirao-environment"
              style={getFieldStyle(styles.select, environmentError)}
              name="environment"
              required
            >
              <option value="">Selecione uma opção...</option>
              <option value="praia">Praia</option>
              <option value="rio">Rio</option>
              <option value="mangue">Mangue</option>
              <option value="restinga">Restinga</option>
              <option value="urbano">Urbano</option>
            </select>
            <FormFieldError error={environmentError} />
          </div>

          <div
            ref={firstErrorField === "coverImage" ? firstErrorRef : null}
            style={styles.inputGroupFull}
          >
            {isMounted ? (
              <CapaUpload
                key={`mutirao-cover-${uploadKey}`}
                label="IMAGEM DE CAPA DO MUTIRÃO"
                error={coverImageError}
              />
            ) : (
              <div style={styles.inputGroupFull}>
                <span style={styles.label}>IMAGEM DE CAPA DO MUTIRÃO</span>
                <div style={styles.loadingContainer}>
                  <span style={styles.loadingText}>Carregando...</span>
                </div>
              </div>
            )}
          </div>

          <div
            ref={firstErrorField === "description" ? firstErrorRef : null}
            style={styles.inputGroupFull}
          >
            <label htmlFor="mutirao-description" style={styles.label}>DESCRIÇÃO CURTA</label>
            <textarea
              id="mutirao-description"
              name="description"
              style={getFieldStyle(styles.input, descriptionError)}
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
  select: {
    width: "100%",
    height: "52px",
    padding: "14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "15px",
    color: "#374151",
    backgroundColor: "#ffffff",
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