import prisma from '@/lib/prisma';
import MeuPerfilForm from '@/components/MeuPerfilForm';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { decrypt } from '@/lib/session';

export default async function GerenciarUsuarioPage() {
  const cookieStore = await cookies();
  const session = await decrypt(cookieStore.get('session')?.value);
  if (!session?.userId) {
    redirect('/admin/login');
  }

  const admin = await prisma.aDM.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  if (!admin) {
    redirect('/admin/login');
  }

  return <MeuPerfilForm admin={admin} />;
}