"use client";

import { useActionState, useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import { updateAdminPublicationAction } from "@/actions/admActions";
import GaleriaUpload from "@/components/GaleriaUpload";
import {
  adminFeedbackStyles,
  getFieldBorderStyle,
  getFieldError,
  getGeneralFormError,
  getUploadWrapperStyle,
} from "@/lib/adminFormUtils";

const fieldsByCategory = {
  Notícia: [
    { name: "title", label: "Título da notícia", maxLength: 255 },
    { name: "content", label: "Conteúdo", multiline: true, minLength: 10 },
    { name: "videoUrl", label: "Link do vídeo", type: "url", required: false },
  ],
  Mutirão: [
    { name: "name", label: "Nome do mutirão", maxLength: 255 },
    {
      name: "type",
      label: "Tipo",
      type: "select",
      options: [
        ["limpeza", "Limpeza"],
        ["plantio", "Plantio"],
        ["outro", "Outro"],
      ],
    },
    { name: "date", label: "Data", type: "date" },
    { name: "time", label: "Horário", type: "time" },
    { name: "location", label: "Local" },
    {
      name: "environment",
      label: "Ambiente",
      type: "select",
      options: [
        ["praia", "Praia"],
        ["rio", "Rio"],
        ["mangue", "Mangue"],
        ["restinga", "Restinga"],
        ["urbano", "Urbano"],
      ],
    },
    { name: "description", label: "Descrição", multiline: true, minLength: 10 },
  ],
  Projeto: [
    { name: "title", label: "Título do projeto", maxLength: 255 },
    { name: "coordinator", label: "Coordenador" },
    { name: "objective", label: "Objetivo", multiline: true, minLength: 10 },
    {
      name: "bodyContent",
      label: "Conteúdo detalhado",
      multiline: true,
      minLength: 20,
    },
    { name: "videoUrl", label: "Link do vídeo (opcional)", type: "url", required: false },
    { name: "pdfUrl", label: "Link do PDF (opcional)", type: "url", required: false },
  ],
  "Memória Caiçara": [
    { name: "title", label: "Título ou homenageado", maxLength: 255 },
    {
      name: "content",
      label: "Conteúdo da memória",
      multiline: true,
      minLength: 15,
    },
    {
      name: "sexo",
      label: "Sexo",
      type: "select",
      options: [
        ["", "Não informado"],
        ["M", "Masculino"],
        ["F", "Feminino"],
      ],
      required: false,
    },
    {
      name: "legendaFoto",
      label: "Legenda da foto",
      required: false,
    },
    {
      name: "textoSecundario",
      label: "Texto secundário / continuação da história",
      multiline: true,
      required: false,
    },
    { name: "videoUrl", label: "Link do vídeo", type: "url", required: false },
  ],
  "Mini-Museu": [
    { name: "title", label: "Título do item", maxLength: 255 },
    { name: "description", label: "Descrição", multiline: true, required: true },
  ],
  Documentos: [
    { name: "name", label: "Nome do documento", maxLength: 255 },
    { name: "description", label: "Descrição", multiline: true, minLength: 10 },
  ],
};

const coverCategories = [
  "Notícia",
  "Mutirão",
  "Projeto",
  "Memória Caiçara",
  "Mini-Museu",
];
const galleryCategories = ["Notícia", "Projeto", "Memória Caiçara"];

export default function EditPublicationModal({
  publication,
  onClose,
  onUpdated,
}) {
  const [feedback, formAction, isPending] = useActionState(
    async (_previousState, formData) => {
      const values = Object.fromEntries(
        Array.from(formData.entries()).filter(
          ([, value]) => typeof value === "string",
        ),
      );

      try {
        formData.delete("galleryImages");
        selectedGalleryFiles.forEach((file) => {
          if (file) {
            formData.append("galleryImages", file);
          }
        });
        formData.append(
          "existingGalleryImages",
          JSON.stringify(existingGalleryImages),
        );

        formData.delete("coverImage");
        if (selectedCoverFile) {
          formData.set("coverImage", selectedCoverFile);
        }
        formData.append(
          "existingCoverImage",
          selectedCoverFile ? "" : existingCoverImage,
        );

        const currentDocumentFile = formData.get("file");
        if (
          selectedDocumentFile &&
          (!currentDocumentFile || currentDocumentFile.size === 0)
        ) {
          formData.set("file", selectedDocumentFile);
        }

        const result = await updateAdminPublicationAction(null, formData);
        if (!result.success) {
          if (result.values) {
            setFieldValues((current) => ({ ...current, ...result.values }));
          }
          return { ...result, values: result.values ?? values };
        }

        onUpdated(result.publication, result.message);
        onClose();
        return result;
      } catch (error) {
        console.error("Erro ao editar publicação:", error);
        return {
          error: "Não foi possível editar a publicação. Tente novamente.",
          values,
        };
      }
    },
    null,
  );
  const [selectedGalleryFiles, setSelectedGalleryFiles] = useState([]);
  const [existingGalleryImages, setExistingGalleryImages] = useState([]);
  const [selectedCoverFile, setSelectedCoverFile] = useState(null);
  const [coverPreviewUrl, setCoverPreviewUrl] = useState("");
  const [existingCoverImage, setExistingCoverImage] = useState("");
  const [selectedDocumentFile, setSelectedDocumentFile] = useState(null);
  const [fieldValues, setFieldValues] = useState(() => publication?.fields ?? {});

  useEffect(() => {
    setFieldValues(publication?.fields ?? {});
    setSelectedGalleryFiles([]);
    setExistingGalleryImages(publication?.media?.galleryImages ?? []);
    setSelectedCoverFile(null);
    setCoverPreviewUrl("");
    setExistingCoverImage(
      publication?.media?.coverImage ?? publication?.media?.imageUrl ?? ""
    );
    setSelectedDocumentFile(null);
  }, [publication]);

  useEffect(() => {
    if (!selectedCoverFile) {
      setCoverPreviewUrl("");
      return;
    }
    const objectUrl = URL.createObjectURL(selectedCoverFile);
    setCoverPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedCoverFile]);

  if (!publication) return null;

  const handleCoverFileChange = (event) => {
    const file = event.target.files?.[0] ?? null;
    if (file) {
      setSelectedCoverFile(file);
    }
  };

  const handleClearNewCover = () => {
    setSelectedCoverFile(null);
    const input = document.getElementById("publication-cover");
    if (input) input.value = "";
  };

  const handleRemoveExistingCoverImage = () => {
    setExistingCoverImage("");
  };

  const handleRemoveExistingGalleryImage = (imageUrlToRemove) => {
    setExistingGalleryImages((current) =>
      current.filter((url) => url !== imageUrlToRemove)
    );
  };

  const activeCoverPreview = coverPreviewUrl || existingCoverImage;
  const isNewCoverSelected = Boolean(coverPreviewUrl);
  const currentFeedback =
    String(feedback?.values?.id ?? "") === String(publication.recordId)
      ? feedback
      : null;
  const coverError = getFieldError(currentFeedback?.errors, ["coverImage", "capa", "cover", "imageUrl"], ["capa", "cover", "imagem"]);
  const galleryError = getFieldError(currentFeedback?.errors, ["galleryImages", "galeria", "gallery"], ["galeria", "gallery"]);
  const fileError = getFieldError(currentFeedback?.errors, ["file", "pdf"], ["pdf", "arquivo"]);
  const generalError = getGeneralFormError(currentFeedback);

  return (
    <div style={styles.overlay}>
      <form
        action={formAction}
        style={styles.modal}
        noValidate
      >
        <header style={styles.header}>
          <div>
            <h2 style={styles.title}>Editar publicação</h2>
            <p style={styles.category}>{publication.category}</p>
          </div>
          <button
            type="button"
            aria-label="Fechar"
            onClick={onClose}
            style={styles.closeButton}
          >
            <FiX size={20} />
          </button>
        </header>

        <input type="hidden" name="id" value={publication.recordId} />
        <input type="hidden" name="category" value={publication.category} />

        {(fieldsByCategory[publication.category] ?? []).map((field) => {
          const fieldError = getFieldError(currentFeedback?.errors, [field.name]);
          const initialValue =
            fieldValues[field.name] ??
            (field.name === "pdfUrl" ? publication.pdfUrl ?? "" : "");

          return (
            <div key={field.name} style={styles.field}>
              <label htmlFor={`publication-${field.name}`} style={styles.label}>
                {field.label}
              </label>
              {field.type === "select" ? (
                <select
                  id={`publication-${field.name}`}
                  name={field.name}
                  value={initialValue}
                  onChange={(event) =>
                    setFieldValues((current) => ({
                      ...current,
                      [field.name]: event.target.value,
                    }))
                  }
                  required={field.required !== false}
                  style={{ ...styles.input, ...getFieldBorderStyle(fieldError) }}
                >
                  {field.options.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              ) : field.multiline ? (
                <textarea
                  id={`publication-${field.name}`}
                  name={field.name}
                  value={initialValue}
                  onChange={(event) =>
                    setFieldValues((current) => ({
                      ...current,
                      [field.name]: event.target.value,
                    }))
                  }
                  required={field.required !== false}
                  minLength={field.minLength}
                  rows={field.name === "description" ? 4 : 6}
                  style={{ ...styles.textarea, ...getFieldBorderStyle(fieldError) }}
                />
              ) : (
                <input
                  id={`publication-${field.name}`}
                  name={field.name}
                  type={field.type ?? "text"}
                  value={initialValue}
                  onChange={(event) =>
                    setFieldValues((current) => ({
                      ...current,
                      [field.name]: event.target.value,
                    }))
                  }
                  required={field.required !== false}
                  minLength={field.minLength ?? (field.type ? undefined : 3)}
                  maxLength={field.maxLength}
                  style={{ ...styles.input, ...getFieldBorderStyle(fieldError) }}
                />
              )}
              {fieldError && <span style={styles.errorText}>{fieldError}</span>}
            </div>
          );
        })}

        {coverCategories.includes(publication.category) && (
          <div style={styles.field}>
            <label htmlFor="publication-cover" style={styles.label}>
              {publication.category === "Mini-Museu"
                ? "Imagem do item"
                : "Imagem de capa"}
            </label>

            {activeCoverPreview && (
              <div style={styles.gallery}>
                <div style={styles.existingItem}>
                  <button
                    type="button"
                    onClick={
                      isNewCoverSelected
                        ? handleClearNewCover
                        : handleRemoveExistingCoverImage
                    }
                    style={styles.removeExistingBtn}
                    title="Remover imagem de capa"
                    aria-label="Remover imagem de capa"
                  >
                    <FiX size={13} color="#ffffff" />
                  </button>
                  <img
                    src={activeCoverPreview}
                    alt={
                      isNewCoverSelected
                        ? "Nova imagem de capa"
                        : "Imagem atual de capa"
                    }
                    style={styles.thumbnail}
                  />
                </div>
              </div>
            )}

            <input
              id="publication-cover"
              type="file"
              accept="image/*"
              onChange={handleCoverFileChange}
              style={{ ...styles.fileInput, ...getFieldBorderStyle(coverError) }}
            />
            {coverError && <span style={styles.errorText}>{coverError}</span>}
          </div>
        )}

        {galleryCategories.includes(publication.category) && (
          <div style={styles.field}>
            <span style={styles.label}>Galeria de imagens</span>

            {existingGalleryImages.length > 0 && (
              <div style={styles.gallery}>
                {existingGalleryImages.map((imageUrl) => (
                  <div key={imageUrl} style={styles.existingItem}>
                    <button
                      type="button"
                      onClick={() => handleRemoveExistingGalleryImage(imageUrl)}
                      style={styles.removeExistingBtn}
                      title="Remover foto da galeria"
                      aria-label="Remover foto da galeria"
                    >
                      <FiX size={13} color="#ffffff" />
                    </button>
                    <a href={imageUrl} target="_blank" rel="noreferrer">
                      <img
                        src={imageUrl}
                        alt="Imagem atual da galeria"
                        style={styles.thumbnail}
                      />
                    </a>
                  </div>
                ))}
              </div>
            )}

            <div style={getUploadWrapperStyle(galleryError)}>
              <GaleriaUpload
                label=""
                titulo="CLIQUE PARA SELECIONAR FOTOS"
                onChange={(files) => setSelectedGalleryFiles(files)}
              />
            </div>
            {galleryError && <span style={styles.errorText}>{galleryError}</span>}
          </div>
        )}

        {publication.category === "Documentos" && (
          <div style={styles.field}>
            <label htmlFor="publication-document" style={styles.label}>
              Arquivo PDF
            </label>
            {publication.media?.fileUrl && (
              <a
                href={publication.media.fileUrl}
                target="_blank"
                rel="noreferrer"
                style={styles.currentFile}
              >
                Abrir PDF atual
              </a>
            )}
            <input
              id="publication-document"
              type="file"
              name="file"
              accept=".pdf,application/pdf"
              onChange={(event) =>
                setSelectedDocumentFile(event.target.files?.[0] ?? null)
              }
              style={{ ...styles.fileInput, ...getFieldBorderStyle(fileError) }}
            />
            {fileError && <span style={styles.errorText}>{fileError}</span>}
          </div>
        )}

        {generalError && <div role="alert" style={styles.errorBanner}>{generalError}</div>}

        <footer style={styles.footer}>
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            style={styles.cancelButton}
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isPending}
            style={styles.saveButton}
          >
            {isPending ? "Salvando..." : "Salvar alterações"}
          </button>
        </footer>
      </form>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    zIndex: 1000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    backgroundColor: "rgba(15, 23, 42, 0.58)",
  },
  modal: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    width: "100%",
    maxWidth: "680px",
    maxHeight: "90vh",
    overflowY: "auto",
    padding: "28px",
    borderRadius: "8px",
    backgroundColor: "#ffffff",
    boxShadow: "0 20px 50px rgba(0, 0, 0, 0.2)",
    boxSizing: "border-box",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "16px",
  },
  title: { margin: 0, color: "#111827", fontSize: "20px" },
  category: { margin: "6px 0 0", color: "#64748b", fontSize: "13px" },
  closeButton: {
    width: "36px",
    height: "36px",
    display: "grid",
    placeItems: "center",
    border: "1px solid #e2e8f0",
    borderRadius: "6px",
    background: "#ffffff",
    color: "#475569",
    cursor: "pointer",
  },
  field: { display: "flex", flexDirection: "column", gap: "8px" },
  label: { color: "#334155", fontSize: "13px", fontWeight: "700" },
  input: {
    width: "100%",
    height: "48px",
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    color: "#1f2937",
    backgroundColor: "#ffffff",
    font: "inherit",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    minHeight: "180px",
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    color: "#1f2937",
    font: "inherit",
    resize: "vertical",
    boxSizing: "border-box",
  },
  fileInput: {
    width: "100%",
    padding: "10px",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    backgroundColor: "#ffffff",
    color: "#334155",
    boxSizing: "border-box",
  },
  currentFile: {
    width: "fit-content",
    color: "#075e4d",
    fontSize: "13px",
    textDecoration: "underline",
  },
  gallery: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    paddingTop: "4px",
  },
  existingItem: {
    position: "relative",
    width: "88px",
  },
  removeExistingBtn: {
    position: "absolute",
    top: "-6px",
    right: "-6px",
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#ef4444",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
    zIndex: 2,
  },
  thumbnail: {
    width: "88px",
    height: "64px",
    objectFit: "cover",
    border: "1px solid #cbd5e1",
    borderRadius: "4px",
    display: "block",
  },
  footer: { display: "flex", justifyContent: "flex-end", gap: "10px" },
  cancelButton: {
    minHeight: "40px",
    padding: "0 14px",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    backgroundColor: "#ffffff",
    color: "#334155",
    cursor: "pointer",
  },
  saveButton: {
    minHeight: "40px",
    padding: "0 16px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#085747",
    color: "#ffffff",
    cursor: "pointer",
  },
  ...adminFeedbackStyles,
};