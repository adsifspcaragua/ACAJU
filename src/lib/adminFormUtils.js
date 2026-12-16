import { useEffect, useRef, useState } from "react";

export function getFieldError(errors, keys, fallbackKeywords = []) {
  if (!errors || typeof errors !== "object") return "";

  for (const key of keys) {
    const val = errors[key];
    if (Array.isArray(val) && val[0]) return val[0];
    if (typeof val === "string" && val.trim()) return val;
  }

  for (const [key, val] of Object.entries(errors)) {
    const lowerKey = key.toLowerCase();
    const text = Array.isArray(val) ? val[0] : val;
    if (typeof text !== "string" || !text.trim()) continue;

    if (
      fallbackKeywords.some(
        (kw) => lowerKey.includes(kw) || text.toLowerCase().includes(kw),
      )
    ) {
      return text;
    }
  }

  return "";
}

export function getGeneralFormError(state) {
  if (!state || state.success) return "";
  if (state.errors && Object.keys(state.errors).length > 0) return "";
  if (typeof state.error === "string" && state.error.trim()) return state.error;
  if (typeof state.generalError === "string" && state.generalError.trim()) {
    return state.generalError;
  }
  if (state.success === false && typeof state.message === "string" && state.message.trim()) {
    return state.message;
  }
  if (typeof state.message === "string" && state.message.trim() && !state.errors) {
    return state.message;
  }
  return "";
}

export function useAutoDismissSuccess(state, defaultMessage, onSuccess) {
  const [successMessage, setSuccessMessage] = useState("");
  const onSuccessRef = useRef(onSuccess);
  onSuccessRef.current = onSuccess;

  useEffect(() => {
    if (!state?.success) return;

    onSuccessRef.current?.();
    setSuccessMessage(state.message || defaultMessage);

    const timer = setTimeout(() => {
      setSuccessMessage("");
    }, 4000);

    return () => clearTimeout(timer);
  }, [state, defaultMessage]);

  return [successMessage, setSuccessMessage];
}

export const adminFeedbackStyles = {
  errorText: {
    color: "#dc2626",
    fontSize: "13px",
    fontWeight: "500",
    marginTop: "2px",
  },
  successBanner: {
    backgroundColor: "#ecfdf5",
    border: "1px solid #10b981",
    color: "#065f46",
    padding: "14px 18px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
  },
  errorBanner: {
    backgroundColor: "#fef2f2",
    border: "1px solid #dc2626",
    color: "#991b1b",
    padding: "14px 18px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
  },
};

export function getFieldBorderStyle(hasError) {
  return {
    border: `1px solid ${hasError ? "#dc2626" : "#d1d5db"}`,
  };
}

export function getUploadWrapperStyle(hasError) {
  return {
    border: hasError ? "1px solid #dc2626" : "none",
    borderRadius: "8px",
    padding: hasError ? "8px" : "0",
  };
}
