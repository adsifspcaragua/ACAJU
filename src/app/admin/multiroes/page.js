"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import SideBarAdmin from "../../../components/SideBarAdmin";
import '@/app/admin/page.admin.css';
import CapaUpload from "@/components/CapaUpload";
import { postMutiraoAction } from '@/actions/admActions';
import {
  adminFeedbackStyles,
  getFieldBorderStyle,
  getFieldError,
  getGeneralFormError,
  getUploadWrapperStyle,
  useAutoDismissSuccess,
} from "@/lib/adminFormUtils";

export default function GerenciarMultiroes() {
  const [state, formAction, isPending] = useActionState(postMutiraoAction, null);

  const formRef = useRef(null);
  const [nameValue, setNameValue] = useState("");
  const [typeValue, setTypeValue] = useState("");
  const [dateValue, setDateValue] = useState("");
  const [timeValue, setTimeValue] = useState("");
  const [locationValue, setLocationValue] = useState("");
  const [environmentValue, setEnvironmentValue] = useState("");
  const [descriptionValue, setDescriptionValue] = useState("");
  const [uploadKey, setUploadKey] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const [successMessage, setSuccessMessage] = useAutoDismissSuccess(
    state,
    "Mutirão publicado com sucesso!",
    () => {
      formRef.current?.reset();
      setNameValue("");
      setTypeValue("");
      setDateValue("");
      setTimeValue("");
      setLocationValue("");
      setEnvironmentValue("");
      setDescriptionValue("");
      setUploadKey((prev) => prev + 1);
    },
  );

  const nameError = getFieldError(state?.errors, ["name", "nome"], ["name", "nome"]);
  const typeError = getFieldError(state?.errors, ["type", "tipo"], ["type", "tipo"]);
  const dateError = getFieldError(state?.errors, ["date", "data"], ["date", "data"]);
  const timeError = getFieldError(state?.errors, ["time", "horario", "horário"], ["time", "horario", "horário"]);
  const locationError = getFieldError(state?.errors, ["location", "local"], ["location", "local"]);
  const environmentError = getFieldError(state?.errors, ["environment", "ambiente"], ["environment", "ambiente"]);
  const coverError = getFieldError(
    state?.errors,
    ["coverImage", "capa", "cover", "cover_image"],
    ["capa", "cover", "imagem de capa"],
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
            <h1 style={styles.pageTitle}>Gerenciar Mutirões</h1>
            <div style={styles.welcomeBadge}>BEM-VINDO, ADMINISTRADOR</div>
          </div>
        </div>

        <form ref={formRef} style={styles.card} onSubmit={handleSubmit} noValidate>
          <div style={styles.inputGroupFull}>
            <label htmlFor="mutirao-name" style={styles.label}>NOME DO MUTIRÃO</label>
            <input
              type="text"
              id="mutirao-name"
              name="name"
              value={nameValue}
              onChange={(e) => setNameValue(e.target.value)}
              placeholder="Ex: Limpeza da Foz do Rio Juqueriquerê 2026"
              style={{ ...styles.input, ...getFieldBorderStyle(nameError) }}
              required
            />
            {nameError && <span style={styles.errorText}>{nameError}</span>}
          </div>

          <div style={styles.row}>
            <div style={styles.inputGroupHalf}>
              <label htmlFor="mutirao-type" style={styles.label}>TIPO DE MUTIRÃO</label>
              <select
                id="mutirao-type"
                style={{ ...styles.select, ...getFieldBorderStyle(typeError) }}
                name="type"
                value={typeValue}
                onChange={(e) => setTypeValue(e.target.value)}
                required
              >
                <option value="">Selecione uma opção...</option>
                <option value="limpeza">Limpeza</option>
                <option value="plantio">Plantio</option>
                <option value="outro">Outro</option>
              </select>
              {typeError && <span style={styles.errorText}>{typeError}</span>}
            </div>

            <div style={styles.inputGroupHalf}>
              <label htmlFor="mutirao-date" style={styles.label}>DATA</label>
              <input
                id="mutirao-date"
                type="date"
                name="date"
                value={dateValue}
                onChange={(e) => setDateValue(e.target.value)}
                style={{ ...styles.input, ...getFieldBorderStyle(dateError) }}
                required
              />
              {dateError && <span style={styles.errorText}>{dateError}</span>}
            </div>
          </div>

          <div style={styles.row}>
            <div style={styles.inputGroupHalf}>
              <label htmlFor="mutirao-time" style={styles.label}>HORÁRIO</label>
              <input
                id="mutirao-time"
                type="time"
                name="time"
                value={timeValue}
                onChange={(e) => setTimeValue(e.target.value)}
                style={{ ...styles.input, ...getFieldBorderStyle(timeError) }}
                required
              />
              {timeError && <span style={styles.errorText}>{timeError}</span>}
            </div>

            <div style={styles.inputGroupHalf}>
              <label htmlFor="mutirao-location" style={styles.label}>LOCAL</label>
              <input
                id="mutirao-location"
                type="text"
                name="location"
                value={locationValue}
                onChange={(e) => setLocationValue(e.target.value)}
                placeholder="Ex: Praia das Palmeiras ou Sede..."
                style={{ ...styles.input, ...getFieldBorderStyle(locationError) }}
                required
              />
              {locationError && <span style={styles.errorText}>{locationError}</span>}
            </div>
          </div>

          <div style={styles.inputGroupFull}>
            <label htmlFor="mutirao-environment" style={styles.label}>AMBIENTE DO LOCAL</label>
            <select
              id="mutirao-environment"
              style={{ ...styles.select, ...getFieldBorderStyle(environmentError) }}
              name="environment"
              value={environmentValue}
              onChange={(e) => setEnvironmentValue(e.target.value)}
              required
            >
              <option value="">Selecione uma opção...</option>
              <option value="praia">Praia</option>
              <option value="rio">Rio</option>
              <option value="mangue">Mangue</option>
              <option value="restinga">Restinga</option>
              <option value="urbano">Urbano</option>
            </select>
            {environmentError && <span style={styles.errorText}>{environmentError}</span>}
          </div>

          <div style={styles.inputGroupFull}>
            <div style={getUploadWrapperStyle(coverError)}>
              {isMounted ? (
                <CapaUpload
                  key={`capa-${uploadKey}`}
                  label="IMAGEM DE CAPA DO MUTIRÃO"
                  name="coverImage"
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
            {coverError && <span style={styles.errorText}>{coverError}</span>}
          </div>

          <div style={styles.inputGroupFull}>
            <label htmlFor="mutirao-description" style={styles.label}>DESCRIÇÃO CURTA</label>
            <textarea
              id="mutirao-description"
              name="description"
              value={descriptionValue}
              onChange={(e) => setDescriptionValue(e.target.value)}
              style={{ ...styles.input, ...getFieldBorderStyle(descriptionError) }}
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