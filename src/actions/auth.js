'use server';

import { loginSchema, registerSchema, updateProfileSchema, changePasswordSchema } from '@/schemas/authSchema';
import { autenticarAdmin, cadastrarAdmin, atualizarDadosAdmin, alterarSenhaAdmin, excluirAdmin, excluirAdminSeNaoForUltimo, listarAdmins } from '@/services/authService';
import { createSession, deleteSession, decrypt } from '../lib/session'
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers'
import { logAdminAction } from '@/lib/logger';

async function getCurrentAdminId() {
  const cookieStore = await cookies();
  const session = await decrypt(cookieStore.get('session')?.value);
  return session?.userId ?? null;
}

export async function loginAction(_prevState, formData) {
  const values = { email: '', pass: '' };

  try {
    const rawEmail = formData.get('email');
    const rawPass = formData.get('pass');
    values.email = typeof rawEmail === 'string' ? rawEmail : '';
    values.pass = typeof rawPass === 'string' ? rawPass : '';

    const validation = loginSchema.safeParse(values);

    if (!validation.success) {
      return {
        error: 'Preencha os campos corretamente.',
        errors: validation.error.flatten().fieldErrors,
        values,
      };
    }

    const admin = await autenticarAdmin(validation.data.email, validation.data.pass);

    if (!admin) {
      return {
        error: 'E-mail ou senha incorretos.',
        values,
      };
    }

    await createSession(admin.id);
    await logAdminAction(admin.id, 'LOGIN');
  } catch (error) {
    console.error('Erro ao fazer login:', error);
    return {
      error: 'Não foi possível entrar agora. Tente novamente.',
      values,
    };
  }

  redirect('/admin/meuPerfil');
}


export async function registerAction(_prevState, formData) {
  const currentAdminId = await getCurrentAdminId();
  if (!currentAdminId) {
    return { success: false, message: 'Sua sessão expirou. Entre novamente para cadastrar um administrador.' };
  }

  const rawData = {
    name: formData.get('name'),
    email: formData.get('email'),
    pass: formData.get('pass'),
  };

  const validation = registerSchema.safeParse(rawData);
  if (!validation.success) {
    return {
      success: false,
      errors: validation.error.flatten().fieldErrors,
      message: 'Confira os campos destacados e tente novamente.',
    };
  }

  try {
    const newAdmin = await cadastrarAdmin(validation.data);
    await logAdminAction(currentAdminId, 'CADASTRAR NOVO ADM');
    revalidatePath('/admin/gerenciarEquipe');

    return {
      success: true,
      message: 'Administrador cadastrado com sucesso!',
      timestamp: Date.now(),
      member: {
        id: newAdmin.id,
        name: newAdmin.name,
        lastAccess: null,
        totalPublications: 0,
      },
    };
  } catch (error) {
    console.error('Erro ao cadastrar administrador:', error);

    if (error.message === 'EMAIL_DUPLICADO' || error.code === 'P2002') {
      return { success: false, message: 'Este e-mail já está cadastrado. Use outro endereço.' };
    }

    if (error.code === 'P2021' || error.code === 'P2022') {
      return { success: false, message: 'A tabela de administradores está diferente do schema Prisma. Atualize o banco e tente novamente.' };
    }

    const code = error.code ? ` (código ${error.code})` : '';
    return { success: false, message: `Não foi possível salvar o administrador. Verifique o banco de dados e tente novamente${code}.` };
  }
}

export async function getTeamMembersAction() {
  const currentAdminId = await getCurrentAdminId();
  if (!currentAdminId) {
    return { members: [], currentAdminId: null, error: 'Sua sessão expirou. Entre novamente para consultar a equipe.' };
  }

  try {
    const admins = await listarAdmins();
    return {
      currentAdminId,
      members: admins.map((admin) => ({
        ...admin,
        lastAccess: admin.lastAccess?.toISOString() ?? null,
      })),
      error: null,
    };
  } catch (error) {
    console.error('Erro ao carregar membros da equipe:', error);
    return {
      members: [],
      currentAdminId,
      error: 'Não foi possível carregar a equipe. Verifique a conexão e as tabelas do banco de dados.',
    };
  }
}

export async function deleteAdminAccountAction(adminId) {
  try {
    const currentAdminId = await getCurrentAdminId();
    if (!currentAdminId) {
      return {
        success: false,
        error: 'Sua sessão expirou. Entre novamente para excluir um administrador.',
      };
    }

    if (typeof adminId !== 'string' || !adminId) {
      return { success: false, error: 'Não foi possível identificar o administrador.' };
    }

    if (adminId === currentAdminId) {
      return {
        success: false,
        error: 'Não é possível excluir sua própria conta enquanto ela está ativa.',
      };
    }

    await excluirAdmin(adminId);
    await logAdminAction(currentAdminId, `EXCLUIU ADMINISTRADOR ${adminId}`.slice(0, 191));
    revalidatePath('/admin/gerenciarEquipe');

    return { success: true, timestamp: Date.now() };
  } catch (error) {
    console.error('Erro ao excluir administrador:', error);

    if (error?.code === 'P2025') {
      return { success: false, error: 'Este administrador não existe ou já foi excluído.' };
    }
    if (error?.code === 'P2003') {
      return {
        success: false,
        error: 'Não foi possível excluir o administrador por causa de vínculos no banco. Atualize o schema do banco e tente novamente.',
      };
    }

    return {
      success: false,
      error: 'Não foi possível excluir o administrador. Verifique a conexão com o banco e tente novamente.',
    };
  }
}

export async function deleteOwnAdminAccountAction(_prevState, _formData) {
  const currentAdminId = await getCurrentAdminId();
  if (!currentAdminId) {
    return { error: 'Sua sessão expirou. Entre novamente para excluir sua conta.' };
  }

  try {
    await excluirAdminSeNaoForUltimo(currentAdminId);
    revalidatePath('/admin/gerenciarEquipe');
    await deleteSession();
  } catch (error) {
    if (error?.message === 'ULTIMO_ADMIN') {
      return {
        error: 'Não é possível excluir a conta porque ela é o único administrador cadastrado.',
      };
    }

    console.error('Erro ao excluir a própria conta:', error);
    return {
      error: 'Não foi possível excluir sua conta. Tente novamente ou contate outro administrador.',
    };
  }

  redirect('/admin/login?notice=account-deleted');
}

export async function updateProfileAction(_prevState, formData) {
  const adminId = await getCurrentAdminId();
  if (!adminId) {
    return { generalError: 'Sessão expirada. Faça login novamente.' };
  }

  const rawData = {
    id: adminId,
    name: formData.get('name'),
    email: formData.get('email'),
  };

  const validation = updateProfileSchema.safeParse(rawData);

  if (!validation.success) {
    console.log('Erro no Zod:', validation.error.flatten().fieldErrors);
    return {
      errors: validation.error.flatten().fieldErrors,
      message: 'Preencha os campos corretamente.',
    };
  }

  try {
    await atualizarDadosAdmin(validation.data);
    await logAdminAction(adminId, 'UPDATE DADOS ADM');
    revalidatePath('/admin/meuPerfil');

    return {
      success: true,
      message: 'Dados atualizados com sucesso!',
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error('Erro no Service/Prisma:', error);
    if (error.message === 'EMAIL_DUPLICADO') {
      return { message: 'Este e-mail já está em uso por outro administrador.' };
    }
    return { message: 'Erro ao atualizar informações.' };
  }
}

export async function changePasswordAction(_prevState, formData) {

  const adminId = await getCurrentAdminId();
  if (!adminId) {
    return { generalError: 'Sessão expirada. Faça login novamente.' };
  }

  const rawData = {
    id: adminId,
    currentPass: formData.get('currentPass'),
    newPass: formData.get('newPass'),
    confirmPass: formData.get('confirmPass'),
  };

  const validation = changePasswordSchema.safeParse(rawData);
  if (!validation.success) {
    return {
      errors: validation.error.flatten().fieldErrors,
      message: 'Verifique os requisitos da nova senha.',
    };
  }

  try {
    await alterarSenhaAdmin(validation.data);
    await logAdminAction(adminId, 'UPDATE SENHA');

    return {
      success: true,
      message: 'Senha alterada com sucesso!',
      timestamp: Date.now(),
    };
  } catch (err) {
    console.error("Erro detalhado no changePassword:", err);

    return {
      message: 'Erro ao alterar a senha.',
      errorDetails: err?.message || String(err)
    };
  }
}

export async function logout() {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('session')?.value;
    const session = sessionToken ? await decrypt(sessionToken) : null;

    if (session?.userId) {
      await logAdminAction(session.userId, 'LOGOUT');
    }
  } catch (err) {
    console.error('Erro ao registrar log de logout:', err);
  }

  // Destrói a sessão e manda para o login
  await deleteSession();
  redirect('/admin/login');
}