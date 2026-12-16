"use client";

import React from "react";
import SideBarAdmin from './SideBarAdmin';
import '@/app/admin/page.admin.css';

import { useActionState } from 'react';
import { updateProfileAction, changePasswordAction, deleteOwnAdminAccountAction } from '@/actions/auth';
import PasswordRequirements from '@/components/PasswordRequirements';
import { isStrongPassword } from '@/schemas/authSchema';
import ConfirmacaoExclusao from '@/components/ConfirmacaoExclusao';
import { mostrarToastSucesso } from '@/components/ToastSucesso';

export default function GerenciarUsuario({ admin }) {
  const [state, formAction, isPending] = useActionState(updateProfileAction, null);
  const [passState, passAction, isPendingPass] = useActionState(changePasswordAction, null);
  const [deleteState, deleteAction, isDeleting] = useActionState(deleteOwnAdminAccountAction, null);
  const [newPassword, setNewPassword] = React.useState('');
  const profileErrorRef = React.useRef(null);
  const passwordErrorRef = React.useRef(null);
  const deleteErrorRef = React.useRef(null);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = React.useState(false);
  const profileMessage = state?.success ? '' : state?.error || state?.generalError || state?.message;
  const passwordMessage = passState?.success ? '' : passState?.error || passState?.generalError || passState?.message;

  React.useEffect(() => {
    if (!profileMessage || state?.success) return;
    profileErrorRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }, [profileMessage, state?.success]);

  React.useEffect(() => {
    if (!passwordMessage || passState?.success) return;
    passwordErrorRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }, [passwordMessage, passState?.success]);

  React.useEffect(() => {
    if (!deleteState?.error) return;
    deleteErrorRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  }, [deleteState?.error]);

  const confirmDeleteAccount = () => {
    if (!isDeleteConfirmOpen || isDeleting) return;
    React.startTransition(() => deleteAction(new FormData()));
  };

  React.useEffect(() => {
    if (!state?.success) return;
    mostrarToastSucesso(state.message || "Dados atualizados com sucesso!");
  }, [state]);

  React.useEffect(() => {
    if (!passState?.success) return;
    mostrarToastSucesso(passState.message || "Senha alterada com sucesso!");
  }, [passState]);

  const dataCadastroFormatada = admin?.createdAt
    ? new Date(admin.createdAt).toLocaleDateString('pt-BR')
    : 'N/A';

  return (
    <div style={styles.container}>
      <SideBarAdmin />

      <main style={styles.mainContent}>

        <div style={styles.headerContainer}>
          <div style={styles.header}>
            <h1 style={styles.pageTitle}>Meu Perfil</h1>
            <div style={styles.welcomeBadge}>BEM-VINDO, ADMINISTRADOR</div>
          </div>
        </div>

        <div style={styles.cardsWrapper}>

          <form action={formAction} style={styles.card}>
            <h2 style={styles.cardTitle}>Informações do Usuário</h2>

            <div style={styles.row}>
              <div style={styles.inputGroupHalf}>
                <label htmlFor="profile-name" style={styles.label}>NOME COMPLETO</label>
                <input
                  id="profile-name"
                  type="text"
                  name="name"
                  placeholder="Ex: Ana Julia Santana"
                  style={styles.input}
                  required
                />
                {state?.errors?.name && (
                  <span className="text-red-500 text-xs">{state.errors.name[0]}</span>
                )}
              </div>

              <div style={styles.inputGroupHalf}>
                <label htmlFor="profile-email" style={styles.label}>E-MAIL</label>
                <input
                  id="profile-email"
                  type="email"
                  name="email"
                  placeholder="Ex: admin@acaju.org"
                  style={styles.input}
                />
                {state?.errors?.email && (
                  <span className="text-red-500 text-xs">{state.errors.email[0]}</span>
                )}
              </div>

              <div style={styles.inputGroupHalf}>
                <label htmlFor="profile-created-at" style={styles.label}>DATA DE CADASTRO</label>
                <input
                  id="profile-created-at"
                  type="text"
                  value={dataCadastroFormatada}
                  placeholder="Ex: 15/01/2024"
                  style={styles.input}
                  disabled
                />
              </div>
            </div>
            
            {profileMessage && (
              <p
                ref={profileErrorRef}
                role={state.success ? 'status' : 'alert'}
                className="text-sm text-center"
                style={{ color: '#991b1b' }}
              >
                {profileMessage}
              </p>
            )}
            <button type="submit" disabled={isPending} className="admin-submit-btn">
              {isPending ? 'Salvando...' : 'Salvar Alterações'}
            </button>
          </form>

          <form style={styles.card} action={passAction}>
            <h2 style={styles.cardTitle}>Alterar senha</h2>

            <div style={styles.row3Cols}>
              <div style={styles.inputGroupThird}>
                <label htmlFor="current-password" style={styles.label}>SENHA ATUAL</label>
                <input
                  id="current-password"
                  type="password"
                  name="currentPass"
                  placeholder="••••••••"
                  style={styles.input}
                  required
                />
                {passState?.errors?.currentPass && (
                  <span style={{ color: 'red', fontSize: '12px' }}>
                    {passState.errors.currentPass[0]}
                  </span>
                )}
              </div>

              <div style={styles.inputGroupThird}>
                <label htmlFor="new-password" style={styles.label}>NOVA SENHA</label>
                <input
                  id="new-password"
                  type="password"
                  name="newPass"
                  placeholder="Mínimo 8 caracteres"
                  style={styles.input}
                  required
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                />
                <PasswordRequirements password={newPassword} />
                {passState?.errors?.newPass && (
                  <span style={{ color: 'red', fontSize: '12px' }}>
                    {passState.errors.newPass[0]}
                  </span>
                )}
              </div>

              <div style={styles.inputGroupThird}>
                <label htmlFor="confirm-password" style={styles.label}>CONFIRMAR NOVA SENHA</label>
                <input
                  id="confirm-password"
                  type="password"
                  name="confirmPass"
                  placeholder="Mínimo 8 caracteres"
                  style={styles.input}
                  required
                />
                {passState?.errors?.confirmPass && (
                  <span style={{ color: 'red', fontSize: '12px' }}>
                    {passState.errors.confirmPass[0]}
                  </span>
                )}
              </div>
            </div>

            {passwordMessage && (
              <p
                ref={passwordErrorRef}
                role={passState.success ? 'status' : 'alert'}
                style={{ color: '#991b1b', fontWeight: 'bold' }}
              >
                {passwordMessage}
              </p>
            )}
            <button type="submit" disabled={isPendingPass || !isStrongPassword(newPassword)} className="admin-submit-btn">
              {isPendingPass ? 'Alterando...' : 'Alterar Senha'}
            </button>
          </form>

          <div style={styles.card}>
            <p style={styles.deleteNoticeText}>
              A exclusão mantém suas publicações, mas as desvincula da sua conta. A operação é bloqueada se você for o único administrador cadastrado.
            </p>

            <button
              type="button"
              className="admin-danger-btn"
              disabled={isDeleting}
              onClick={() => setIsDeleteConfirmOpen(true)}
            >
              Excluir Conta
            </button>
          </div>

        </div>
      </main>
      <ConfirmacaoExclusao
        isOpen={isDeleteConfirmOpen}
        title="Excluir sua conta?"
        message="Esta ação encerra sua sessão e remove sua conta. As publicações serão mantidas, mas deixarão de estar associadas a você. Não é possível excluir a conta se você for o último administrador."
        error={deleteState?.error}
        errorRef={deleteErrorRef}
        isPending={isDeleting}
        onCancel={() => setIsDeleteConfirmOpen(false)}
        onConfirm={confirmDeleteAccount}
      />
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
  cardsWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "28px",
    width: "100%",
    maxWidth: "950px",
    boxSizing: "border-box",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "20px",
    padding: "40px 50px",
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    width: "100%",
    boxSizing: "border-box",
  },
  cardTitle: {
    margin: 0,
    alignSelf: "center",
    color: "#6b0000",
    fontSize: "18px",
    fontWeight: "bold",
  },
  row: {
    display: "flex",
    flexDirection: "column",
    gap: "28px",
    width: "100%",
    boxSizing: "border-box",
  },
  row3Cols: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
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
  inputGroupThird: {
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
  deleteNoticeText: {
    color: "#4b5563",
    fontSize: "14px",
    lineHeight: "1.6",
    textAlign: "center",
    margin: "10px 0 0 0",
  },
};