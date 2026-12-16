const fieldLabels = {
  title: "Título ou nome",
  content: "Conteúdo",
  legendaFoto: "Legenda da foto",
  textoSecundario: "Texto secundário",
  sexo: "Sexo",
  coordinator: "Coordenador",
  objective: "Objetivo",
  bodyContent: "Texto detalhado",
  videoUrl: "Link do vídeo",
  requiresReview: "Solicitação de análise",
  name: "Nome",
  type: "Tipo",
  date: "Data",
  time: "Horário",
  location: "Local",
  environment: "Ambiente",
  description: "Descrição",
  coverImage: "Imagem de capa",
  galleryImages: "Galeria de imagens",
  file: "Arquivo PDF",
};

export function getFieldError(errors, field) {
  const value = errors?.[field];
  if (Array.isArray(value)) {
    return value.find((message) => typeof message === "string" && message.trim()) ?? "";
  }
  return typeof value === "string" ? value : "";
}

export function getFirstFieldError(errors, fields) {
  return fields.find((field) => getFieldError(errors, field)) ?? null;
}

export function getFieldStyle(baseStyle, error) {
  return error ? { ...baseStyle, border: "1px solid #991b1b" } : baseStyle;
}

export function FormFieldError({ error }) {
  if (!error) return null;

  return (
    <span
      role="alert"
      style={{ color: "#991b1b", fontSize: "13px", fontWeight: "500" }}
    >
      {error}
    </span>
  );
}

export default function FormFeedback({ state }) {
  if (!state || state.success) return null;

  const fieldErrors = Object.entries(state?.errors ?? {}).flatMap(([field, messages]) =>
    (Array.isArray(messages) ? messages : [messages]).filter(Boolean).map((message, index) => ({
      field,
      message,
      index,
    })),
  );
  const summary = state.error || (fieldErrors.length > 0 ? state.message : "");

  if (!summary && fieldErrors.length === 0) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      style={{
        width: "100%",
        padding: "12px 16px",
        borderLeft: "4px solid #991b1b",
        backgroundColor: "#fdf2f2",
        color: "#991b1b",
        boxSizing: "border-box",
      }}
    >
      {summary && <p style={{ margin: 0 }}>{summary}</p>}
      {fieldErrors.length > 0 && (
        <ul style={{ margin: summary ? "8px 0 0" : 0, paddingLeft: "20px" }}>
          {fieldErrors.map(({ field, message, index }) => (
            <li key={`${field}-${index}`}>
              <strong>{fieldLabels[field] ?? field}:</strong> {message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}