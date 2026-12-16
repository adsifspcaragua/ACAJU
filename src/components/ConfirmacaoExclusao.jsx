"use client";

export default function ConfirmacaoExclusao({
  isOpen,
  title = "Confirmar exclusão?",
  message,
  error,
  errorRef,
  isPending = false,
  onCancel,
  onConfirm,
}) {
  if (!isOpen) return null;

  return (
    <div style={styles.overlay}>
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-delete-title"
        style={styles.dialog}
      >
        <h2 id="confirm-delete-title" style={styles.title}>{title}</h2>
        <p style={styles.message}>{message}</p>
        {error && <p ref={errorRef} role="alert" style={styles.error}>{error}</p>}
        <footer style={styles.footer}>
          <button type="button" onClick={onCancel} disabled={isPending} style={styles.cancel}>
            Cancelar
          </button>
          <button type="button" onClick={onConfirm} disabled={isPending} style={styles.confirm}>
            {isPending ? "Excluindo..." : "Confirmar Exclusão"}
          </button>
        </footer>
      </section>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    zIndex: 1100,
    display: "grid",
    placeItems: "center",
    padding: "20px",
    backgroundColor: "rgba(15, 23, 42, 0.62)",
  },
  dialog: {
    width: "100%",
    maxWidth: "460px",
    padding: "28px",
    borderRadius: "12px",
    backgroundColor: "#ffffff",
    boxShadow: "0 24px 60px rgba(0, 0, 0, 0.24)",
    boxSizing: "border-box",
  },
  title: { margin: "0 0 12px", color: "#6b0000", fontSize: "21px" },
  message: { margin: "0", color: "#475569", fontSize: "14px", lineHeight: 1.6 },
  error: {
    margin: "14px 0 0",
    color: "#991b1b",
    fontSize: "13px",
  },
  footer: { display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "24px" },
  cancel: {
    minHeight: "40px",
    padding: "0 14px",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    backgroundColor: "#f1f5f9",
    color: "#334155",
    cursor: "pointer",
  },
  confirm: {
    minHeight: "40px",
    padding: "0 16px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#6b0000",
    color: "#ffffff",
    cursor: "pointer",
  },
};
