"use client";

import { useEffect, useState } from "react";
import { FiCheckCircle } from "react-icons/fi";

const SUCCESS_EVENT = "acaju:success";

export function mostrarToastSucesso(message) {
  if (typeof window === "undefined" || !message) return;
  window.dispatchEvent(new CustomEvent(SUCCESS_EVENT, { detail: { message } }));
}

export default function ToastSucesso() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const showToast = (message) => {
      setToast({ message: message || "Operação concluída com sucesso." });
    };
    const handleSuccess = (event) => {
      showToast(event.detail?.message);
    };

    window.addEventListener(SUCCESS_EVENT, handleSuccess);
    const url = new URL(window.location.href);
    if (url.searchParams.get("notice") === "account-deleted") {
      showToast("Conta excluída com sucesso.");
      url.searchParams.delete("notice");
      window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    }

    return () => window.removeEventListener(SUCCESS_EVENT, handleSuccess);
  }, []);

  useEffect(() => {
    if (!toast) return;

    const timeout = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timeout);
  }, [toast]);

  if (!toast) return null;

  return (
    <output
      aria-live="polite"
      style={styles.toast}
    >
      <FiCheckCircle size={21} aria-hidden="true" />
      <span>{toast.message}</span>
    </output>
  );
}

const styles = {
  toast: {
    position: "fixed",
    top: "24px",
    right: "24px",
    zIndex: 1200,
    display: "flex",
    alignItems: "center",
    gap: "10px",
    maxWidth: "min(420px, calc(100vw - 32px))",
    padding: "14px 18px",
    borderRadius: "8px",
    backgroundColor: "#059669",
    color: "#ffffff",
    boxShadow: "0 10px 24px rgba(0, 0, 0, 0.2)",
    fontSize: "14px",
    fontWeight: 600,
  },
};
