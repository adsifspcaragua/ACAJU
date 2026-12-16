"use client";

import { startTransition, useActionState, useState } from "react";
import SideBarAdmin from './SideBarAdmin';
import '@/app/admin/page.admin.css';
import { updateProfileAction, changePasswordAction } from '@/actions/auth';
import { deleteAdminAction } from '@/actions/admActions';
import ConfirmacaoExclusao from '@/components/ConfirmacaoExclusao';
import PasswordInput from '@/components/PasswordInput';
import PasswordRequirements from '@/components/PasswordRequirements';
import { isStrongPassword } from '@/schemas/authSchema';
import {
  adminFeedbackStyles,
  getFieldBorderStyle,
  getFieldError,
  getGeneralFormError,
  useAutoDismissSuccess,
} from '@/lib/adminFormUtils';

export default function GerenciarUsuario({ admin }) {
  const [state, formAction, isPending] = useActionState(updateProfileAction, null);
  const [passState, passAction, isPendingPass] = useActionState(changePasswordAction, null);
  const [nameValue, setNameValue] = useState('');
  const [emailValue, setEmailValue] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [newPassTouched, setNewPassTouched] = useState(false);
  const [confirmPassTouched, setConfirmPassTouched] = useState(false);
  const [passSubmitAttempted, setPassSubmitAttempted] = useState(false);
  const [passwordResetTrigger, setPasswordResetTrigger] = useState(0);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const [profileSuccess, setProfileSuccess] = useAutoDismissSuccess(
    state,
    'Dados atualizados com sucesso!',
  );

  const [passwordSuccess, setPasswordSuccess] = useAutoDismissSuccess(
    passState,
    'Senha alterada com sucesso!',
    () => {
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setNewPassTouched(false);
      setConfirmPassTouched(false);
      setPassSubmitAttempted(false);
      setPasswordResetTrigger((prev) => prev + 1);
    },
  );

  const nameError = getFieldError(state?.errors, ['name', 'nome'], ['name', 'nome']);
  const emailError = getFieldError(state?.errors, ['email', 'e-mail'], ['email', 'e-mail']);
  const profileGeneralError = getGeneralFormError(state);

  const currentPassError = getFieldError(passState?.errors, ['currentPass'], ['atual', 'current']);
  const newPassError = !isStrongPassword(newPassword)
    ? (newPassTouched || passSubmitAttempted || Boolean(passState?.errors?.newPass)
        ? 'Senha insuficiente. Preencha todos os requisitos acima.'
        : '')
    : '';
  const confirmPassError =
    confirmPassword !== newPassword
      ? (confirmPassTouched || passSubmitAttempted || Boolean(passState?.errors?.confirmPass)
          ? 'As senhas não coincidem.'
          : '')
      : !confirmPassword && passSubmitAttempted
        ? getFieldError(passState?.errors, ['confirmPass'], ['confirm', 'coincidem'])
        : '';
  const passwordGeneralError = getGeneralFormError(passState);

  const handleProfileSubmit = (event) => {
    event.preventDefault();
    setProfileSuccess('');
    startTransition(() => formAction(new FormData(event.currentTarget)));
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();
    setPasswordSuccess('');
    setPassSubmitAttempted(true);
    setPasswordResetTrigger((prev) => prev + 1);
    startTransition(() => passAction(new FormData(event.currentTarget)));
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    setDeleteError('');
    try {
      const result = await deleteAdminAction();
      if (!result.success) {
        setDeleteError(result.error);
      }
    } catch (error) {
      console.error('Erro ao excluir a própria conta:', error);
      setDeleteError('Não foi possível excluir sua conta. Tente novamente.');
    } finally {
      setIsDeleting(false);
    }
  };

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

          <form onSubmit={handleProfileSubmit} style={styles.card} noValidate>
            <h2 style={styles.cardTitle}>Informações do Usuário</h2>

            <div style={styles.row}>
              <div style={styles.inputGroupHalf}>
                <label htmlFor="profile-name" style={styles.label}>NOME COMPLETO</label>
                <input
                  id="profile-name"
                  type="text"
                  name="name"
                  value={nameValue}
                  onChange={(event) => setNameValue(event.target.value)}
                  placeholder="Ex: Ana Julia Santana"
                  style={{ ...styles.input, ...getFieldBorderStyle(nameError) }}
                  required
                />
                {nameError && <span style={styles.errorText}>{nameError}</span>}
              </div>

              <div style={styles.inputGroupHalf}>
                <label htmlFor="profile-email" style={styles.label}>E-MAIL</label>
                <input
                  id="profile-email"
                  type="email"
                  name="email"
                  value={emailValue}
                  onChange={(event) => setEmailValue(event.target.value)}
                  placeholder="Ex: admin@acaju.org"
                  style={{ ...styles.input, ...getFieldBorderStyle(emailError) }}
                />
                {emailError && <span style={styles.errorText}>{emailError}</span>}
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

            {profileGeneralError && <div role="alert" style={styles.errorBanner}>{profileGeneralError}</div>}
            {profileSuccess && <div style={styles.successBanner}>{profileSuccess}</div>}
            
            <button type="submit" disabled={isPending} className="admin-submit-btn">
              {isPending ? 'Salvando...' : 'Salvar Alterações'}
            </button>
          </form>

          <form style={styles.card} onSubmit={handlePasswordSubmit} noValidate>
            <h2 style={styles.cardTitle}>Alterar senha</h2>

            <div style={styles.row3Cols}>
              <div style={styles.inputGroupThird}>
                <label htmlFor="current-password" style={styles.label}>SENHA ATUAL</label>
                <PasswordInput
                  id="current-password"
                  name="currentPass"
                  value={currentPassword}
                  resetTrigger={passwordResetTrigger}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                  placeholder="••••••••"
                  style={{ ...styles.input, ...getFieldBorderStyle(currentPassError) }}
                  required
                />
                {currentPassError && <span style={styles.errorText}>{currentPassError}</span>}
              </div>

              <div style={styles.inputGroupThird}>
                <label htmlFor="new-password" style={styles.label}>NOVA SENHA</label>
                <PasswordInput
                  id="new-password"
                  name="newPass"
                  placeholder="Mínimo 8 caracteres"
                  style={{ ...styles.input, ...getFieldBorderStyle(newPassError) }}
                  required
                  value={newPassword}
                  resetTrigger={passwordResetTrigger}
                  onChange={(event) => setNewPassword(event.target.value)}
                  onBlur={() => {
                    if (newPassword.length > 0) setNewPassTouched(true);
                  }}
                />
                <PasswordRequirements password={newPassword} />
                {newPassError && <span style={styles.errorText}>{newPassError}</span>}
              </div>

              <div style={styles.inputGroupThird}>
                <label htmlFor="confirm-password" style={styles.label}>CONFIRMAR NOVA SENHA</label>
                <PasswordInput
                  id="confirm-password"
                  name="confirmPass"
                  value={confirmPassword}
                  resetTrigger={passwordResetTrigger}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  onBlur={() => {
                    if (confirmPassword.length > 0) setConfirmPassTouched(true);
                  }}
                  placeholder="Mínimo 8 caracteres"
                  style={{ ...styles.input, ...getFieldBorderStyle(confirmPassError) }}
                  required
                />
                {confirmPassError && <span style={styles.errorText}>{confirmPassError}</span>}
              </div>
            </div>

            {passwordGeneralError && <div role="alert" style={styles.errorBanner}>{passwordGeneralError}</div>}
            {passwordSuccess && <div style={styles.successBanner}>{passwordSuccess}</div>}

            <button type="submit" disabled={isPendingPass} className="admin-submit-btn">
              {isPendingPass ? 'Alterando...' : 'Alterar Senha'}
            </button>
          </form>

          <div style={styles.card}>
            <p style={styles.deleteNoticeText}>
              Ao excluir sua conta, você perderá permanentemente o acesso ao painel administrativo da ACAJU. Esta ação não poderá ser desfeita.
            </p>

            <button
              type="button"
              className="admin-danger-btn"
              onClick={() => {
                setDeleteError('');
                setIsDeleteOpen(true);
              }}
            >
              Excluir Minha Conta
            </button>
          </div>

        </div>
      </main>
      <ConfirmacaoExclusao
        isOpen={isDeleteOpen}
        title="Excluir minha conta?"
        message="Essa ação é permanente. Seus conteúdos serão mantidos, mas você perderá o acesso administrativo."
        error={deleteError}
        isPending={isDeleting}
        onCancel={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteAccount}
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
    color: "#024039",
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
    color: "#0c3110",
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
  ...adminFeedbackStyles,
};