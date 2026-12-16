"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { loginAction } from "@/actions/auth";
import NavbarACAJU from "@/components/Navbar";
import styles from "./page.module.css";

export default function Login() {
  const [state, formAction, isPending] = useActionState(loginAction, null);
  const errorAlertRef = useRef(null);

  useEffect(() => {
    if (!state?.error) return;
    errorAlertRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, [state?.error]);

  return (
    <div className={styles.page}>
      <NavbarACAJU />
      <main className={styles.main}>
        <section className={styles.card} aria-labelledby="login-title">
          <header className={styles.header}>
            <h1 id="login-title" className={styles.title}>
              ACAJU
            </h1>
            <p className={styles.subtitle}>Painel Administrativo</p>
          </header>

          <form className={styles.form} action={formAction}>
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="email">
                E-mail
              </label>
              <input
                type="email"
                id="email"
                name="email"
                defaultValue={state?.values?.email ?? ""}
                placeholder="admin@acaju.org"
                className={styles.input}
                required
              />
              {state?.errors?.email && (
                <span className={styles.fieldError}>
                  {state.errors.email[0]}
                </span>
              )}
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="pass">
                Senha
              </label>
              <input
                type="password"
                id="pass"
                name="pass"
                defaultValue={state?.values?.pass ?? ""}
                placeholder="••••••••"
                className={styles.input}
                required
              />
              {state?.errors?.pass && (
                <span className={styles.fieldError}>
                  {state.errors.pass[0]}
                </span>
              )}
            </div>

            {state?.error && (
              <p ref={errorAlertRef} role="alert" className={styles.errorAlert}>
                {state.error}
              </p>
            )}
            <button
              type="submit"
              disabled={isPending}
              className={styles.button}
            >
              {isPending ? "Entrando..." : "Entrar no Sistema"}
            </button>
          </form>

          <div className={styles.footer}>
            <Link href="/admin/forgotPassword/" className={styles.secondaryLink}>
              Esqueci minha senha
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
