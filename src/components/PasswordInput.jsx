"use client";

import { useEffect, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function PasswordInput({
  value = "",
  onFocus,
  onBlur,
  style,
  resetTrigger = 0,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (resetTrigger > 0) {
      setShowPassword(false);
      setIsFocused(false);
    }
  }, [resetTrigger]);

  const showToggle = isFocused || String(value).length > 0;

  return (
    <div style={styles.wrapper}>
      <input
        {...props}
        type={showPassword ? "text" : "password"}
        value={value}
        onFocus={(event) => {
          setIsFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setIsFocused(false);
          onBlur?.(event);
        }}
        style={{
          ...style,
          paddingRight: showToggle ? "44px" : style?.padding ?? "14px",
        }}
      />
      {showToggle && (
        <button
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => setShowPassword((prev) => !prev)}
          aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
          title={showPassword ? "Ocultar senha" : "Mostrar senha"}
          style={styles.toggleButton}
        >
          {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
        </button>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    position: "relative",
    width: "100%",
    display: "flex",
    alignItems: "center",
  },
  toggleButton: {
    position: "absolute",
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "transparent",
    border: "none",
    padding: "4px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#6b7280",
    cursor: "pointer",
  },
};
