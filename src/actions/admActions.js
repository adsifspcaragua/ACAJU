'use server';
import { createNews, deleteAdminPublication, getAdminPendingPublications, getAdminPublications, getOperatingHours, postMutirao, postProjects, postMemoriasCaicaras, postMiniMuseuItem, postDocumentPost, reviewAdminPublication, saveOperatingHours, updateAdminPublication } from '@/./services/admServies';
import { createNewsSchema, createMutiraoSchema, createProjetoSchema, createMemoriaSchema, createMiniMuseuSchema, createDocumentoSchema } from '@/schemas/admSchema';
import { operatingHoursSchema, updatePublicationSchemas } from '@/schemas/admSchema';
import { decrypt } from '../lib/session'
import { saveFileLocally } from '@/lib/upload';
import { logAdminAction } from '@/lib/logger';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation';
import prisma from '@/lib/prisma';
import { deleteSession } from '@/lib/session';

async function getCurrentAdminId() {
    const cookieStore = await cookies();
    const session = await decrypt(cookieStore.get('session')?.value);
    return session?.userId ?? null;
}

function validationFailure(validation) {
    return {
        errors: validation.error.flatten().fieldErrors,
        message: 'Revise os campos indicados e tente novamente.',
    };
}

function hasUploadedFile(file) {
    return file && typeof file !== 'string' && file.size > 0 && typeof file.arrayBuffer === 'function';
}

function getFormTextValues(formData) {
    return Object.fromEntries(
        Array.from(formData.entries()).filter(([, value]) => typeof value === 'string'),
    );
}

function isImageFile(file) {
    return file.type.startsWith('image/') || /\.(png|jpe?g|webp|gif|avif)$/i.test(file.name);
}

function isPdfFile(file) {
    return file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
}

function validateCoverImageFile(file, emptyMessage = 'A imagem de capa é obrigatória.') {
    if (!hasUploadedFile(file)) {
        return emptyMessage;
    }
    if (!isImageFile(file)) {
        return 'A capa precisa ser um arquivo de imagem (PNG, JPEG, WebP, GIF ou AVIF).';
    }
    return null;
}

function mergeValidationErrors(validation, extraErrors = {}) {
    const fieldErrors = validation.success ? {} : { ...validation.error.flatten().fieldErrors };
    for (const [key, message] of Object.entries(extraErrors)) {
        if (message) {
            fieldErrors[key] = [message];
        }
    }
    return Object.keys(fieldErrors).length > 0 ? fieldErrors : null;
}

function databaseFailure(error, itemName) {
    if (error?.code === 'P2021') {
        const table = error.meta?.table;
        return `A tabela ${table ? `"${table}"` : `de ${itemName}`} não existe no banco. Sincronize as migrations do Prisma.`;
    }

    if (error?.code === 'P2022') {
        const column = error.meta?.column;
        return `A estrutura da tabela de ${itemName} está desatualizada${column ? ` (coluna ${column})` : ''}. Atualize o banco pelo schema Prisma.`;
    }

    if (error?.code === 'P2003') {
        return 'A sessão não está associada a um administrador válido. Saia e entre novamente.';
    }

    const code = error?.code ? ` (código ${error.code})` : '';
    return `Não foi possível salvar ${itemName}. Verifique os dados e a conexão com o banco${code}.`;
}

export async function getAdminPublicationsAction() {
    const currentAdminId = await getCurrentAdminId();
    if (!currentAdminId) {
        return { publications: [], warnings: [], error: 'Sua sessão expirou. Entre novamente para consultar as publicações.' };
    }

    try {
        return { ...(await getAdminPublications()), error: null };
    } catch (error) {
        console.error('Erro ao carregar publicações:', error);
        return {
            publications: [],
            warnings: [],
            error: `Não foi possível carregar as publicações do banco de dados${error?.code ? ` (código ${error.code})` : ''}.`,
        };
    }
}

export async function getAdminPendingPublicationsAction() {
    const currentAdminId = await getCurrentAdminId();
    if (!currentAdminId) {
        return { publications: [], error: 'Sua sessão expirou. Entre novamente para consultar as pendências.' };
    }

    try {
        return { publications: await getAdminPendingPublications(), error: null };
    } catch (error) {
        console.error('Erro ao carregar pendências:', error);
        return { publications: [], error: databaseFailure(error, 'as pendências') };
    }
}

export async function reviewAdminPublicationAction(_prevState, formData) {
    const currentAdminId = await getCurrentAdminId();
    if (!currentAdminId) {
        return { error: 'Sua sessão expirou. Entre novamente para analisar a publicação.' };
    }

    const id = formData.get('id');
    const category = formData.get('category');
    const decision = formData.get('decision');
    const reason = String(formData.get('reason') ?? '').trim();

    if (typeof id !== 'string' || !id || !['Notícia', 'Projeto'].includes(category) || !['APPROVED', 'REJECTED'].includes(decision)) {
        return { error: 'Não foi possível identificar a publicação ou a decisão.' };
    }
    if (decision === 'REJECTED' && reason.length < 5) {
        return { error: 'Informe uma justificativa de pelo menos 5 caracteres para rejeitar.' };
    }

    try {
        await reviewAdminPublication({ id, category, decision });
        const action = decision === 'APPROVED' ? 'APROVOU' : `REJEITOU: ${reason}`;
        await logAdminAction(currentAdminId, `${action} ${category} ${id}`.slice(0, 191));
        revalidatePath('/admin/pendencias');
        revalidatePath('/admin/gerenciarPublicacoes');
        if (decision === 'APPROVED') {
            revalidatePath(category === 'Notícia' ? '/noticias' : '/projetos');
        }
        return {
            success: true,
            id: `${category}-${id}`,
            message: decision === 'APPROVED'
                ? (category === 'Projeto' ? 'Projeto publicado com sucesso!' : 'Notícia publicada com sucesso!')
                : 'Publicação rejeitada.',
        };
    } catch (error) {
        console.error('Erro ao analisar publicação:', error);
        return { error: databaseFailure(error, 'a publicação') };
    }
}

export async function updateAdminPublicationAction(_prevState, formData) {
    let values = {};
    let category = '';
    try {
        values = getFormTextValues(formData);
        category = values.category;

        const currentAdminId = await getCurrentAdminId();
        if (!currentAdminId) {
            return {
                error: 'Sua sessão expirou. Entre novamente para editar a publicação.',
                values,
            };
        }

        const id = values.id;
        const schema = updatePublicationSchemas[category];
        if (!id || !schema) {
            return {
                error: 'Não foi possível identificar a publicação ou seus campos.',
                values,
            };
        }

        const validation = schema.safeParse(values);
        const coverFile = formData.get('coverImage');
        const galleryFiles = formData.getAll('galleryImages').filter(hasUploadedFile);
        const documentFile = formData.get('file');

        const coverFolders = {
            'Notícia': 'newsCover',
            'Mutirão': 'mutiraoCover',
            'Projeto': 'projectsCover',
            'Memória Caiçara': 'memoriasCover',
            'Mini-Museu': 'MiniMuseuImages',
        };
        const galleryFolders = {
            'Notícia': 'newsImage',
            'Projeto': 'projectsImages',
            'Memória Caiçara': 'memoriasImages',
        };

        let coverError = null;
        if (hasUploadedFile(coverFile)) {
            if (!coverFolders[category]) {
                coverError = 'Esta categoria não possui imagem de capa.';
            } else if (!isImageFile(coverFile)) {
                coverError = 'A capa precisa ser um arquivo de imagem (PNG, JPEG, WebP, GIF ou AVIF).';
            }
        } else if (
            coverFolders[category] &&
            formData.has('existingCoverImage') &&
            !String(formData.get('existingCoverImage') ?? '').trim()
        ) {
            coverError = category === 'Mini-Museu'
                ? 'A imagem do item é obrigatória.'
                : 'A imagem de capa é obrigatória.';
        }

        let galleryError = null;
        if (galleryFiles.length > 0) {
            if (!galleryFolders[category]) {
                galleryError = 'Esta categoria não possui galeria de imagens.';
            } else if (!galleryFiles.every(isImageFile)) {
                galleryError = 'A galeria aceita somente arquivos de imagem.';
            }
        }

        let fileError = null;
        if (hasUploadedFile(documentFile)) {
            if (category !== 'Documentos') {
                fileError = 'O arquivo PDF só pode ser alterado na categoria Documentos.';
            } else if (!isPdfFile(documentFile)) {
                fileError = 'O novo arquivo precisa estar no formato PDF.';
            }
        }

        const errors = mergeValidationErrors(validation, {
            coverImage: coverError,
            galleryImages: galleryError,
            file: fileError,
        });

        if (errors) {
            return {
                error: 'Revise os campos indicados e tente novamente.',
                errors,
                values,
            };
        }

        const media = {};
        if (hasUploadedFile(coverFile)) {
            try {
                const coverPath = await saveFileLocally(coverFile, coverFolders[category]);
                if (category === 'Mini-Museu') media.imageUrl = coverPath;
                else media.coverImage = coverPath;
            } catch (error) {
                console.error('Erro ao salvar imagem de capa:', error);
                return {
                    error: 'Revise os campos indicados e tente novamente.',
                    errors: { coverImage: ['Não foi possível salvar a imagem de capa.'] },
                    values,
                };
            }
        }

        if (galleryFiles.length > 0) {
            try {
                media.galleryImages = await Promise.all(
                    galleryFiles.map((file) => saveFileLocally(file, galleryFolders[category])),
                );
            } catch (error) {
                console.error('Erro ao salvar galeria de imagens:', error);
                return {
                    error: 'Revise os campos indicados e tente novamente.',
                    errors: { galleryImages: ['Não foi possível salvar as imagens da galeria.'] },
                    values,
                };
            }
        }

        if (hasUploadedFile(documentFile)) {
            try {
                media.fileUrl = await saveFileLocally(documentFile, 'documents');
            } catch (error) {
                console.error('Erro ao salvar arquivo PDF:', error);
                return {
                    error: 'Revise os campos indicados e tente novamente.',
                    errors: { file: ['Não foi possível salvar o arquivo PDF.'] },
                    values,
                };
            }
        }

        const updated = await updateAdminPublication({ id, category, fields: validation.data, media });
        const auditLog = await logAdminAction(currentAdminId, `EDITOU ${category} ${id}`.slice(0, 191));
        revalidatePath('/admin/gerenciarPublicacoes');
        if (category === 'Memória Caiçara') {
            revalidatePath('/memoriasCaicaras');
        }
        const updatedTitle = validation.data.title ?? validation.data.name;
        return {
            success: true,
            message: 'Publicação atualizada com sucesso!',
            timestamp: Date.now(),
            publication: {
                id: `${category}-${updated.id}`,
                title: updatedTitle,
                fields: validation.data,
                content: validation.data.content ?? validation.data.bodyContent ?? validation.data.description ?? '',
                media,
                updatedAt: auditLog?.loginAt?.toISOString() ?? new Date().toISOString(),
                updatedByName: auditLog?.ADM?.name ?? 'Administrador atual',
            },
        };
    } catch (error) {
        console.error('Erro ao editar publicação:', error);
        const errorMessage = category === 'Memória Caiçara' && !error?.code
            ? 'Não foi possível editar a memória. Confira os dados e os arquivos e tente novamente.'
            : databaseFailure(error, category === 'Memória Caiçara' ? 'a memória caiçara' : 'a publicação');
        return { error: errorMessage, values };
    }
}

export async function deleteAdminPublicationAction(category, id) {
    const currentAdminId = await getCurrentAdminId();
    if (!currentAdminId) {
        return { success: false, error: 'Sua sessão expirou. Entre novamente para excluir a publicação.' };
    }
    if (!['Notícia', 'Mutirão', 'Projeto', 'Memória Caiçara', 'Mini-Museu', 'Documentos'].includes(category) || typeof id !== 'string' || !id) {
        return { success: false, error: 'Não foi possível identificar a publicação.' };
    }

    try {
        await deleteAdminPublication({ category, id });
        await logAdminAction(currentAdminId, `EXCLUIU ${category} ${id}`.slice(0, 191));
        revalidatePath('/admin/gerenciarPublicacoes');
        revalidatePath('/admin/pendencias');
        if (category === 'Memória Caiçara') {
            revalidatePath('/memoriasCaicaras');
        }
        return { success: true };
    } catch (error) {
        console.error('Erro ao excluir publicação:', error);
        return { success: false, error: databaseFailure(error, 'a publicação') };
    }
}

export async function deleteAdminAction(targetAdminId) {
    const currentAdminId = await getCurrentAdminId();
    if (!currentAdminId) {
        return { success: false, error: 'Sua sessão expirou. Entre novamente para excluir um administrador.' };
    }

    const adminId = targetAdminId ?? currentAdminId;
    if (typeof adminId !== 'string' || !adminId.trim()) {
        return { success: false, error: 'Não foi possível identificar o administrador.' };
    }

    try {
        await prisma.$transaction(async (tx) => {
            await tx.$queryRaw`SELECT id FROM \`adm\` FOR UPDATE`;
            const adminCount = await tx.aDM.count();
            if (adminCount <= 1) {
                throw new Error('ULTIMO_ADMIN');
            }

            const admin = await tx.aDM.findUnique({ where: { id: adminId }, select: { id: true } });
            if (!admin) {
                throw new Error('ADMIN_NAO_ENCONTRADO');
            }

            await tx.aDMLOG.create({
                data: {
                    adminId: currentAdminId,
                    action: `EXCLUIU ADM ${adminId}`.slice(0, 191),
                },
            });

            await tx.$executeRaw`UPDATE \`news\` SET \`adminId\` = NULL WHERE \`adminId\` = ${adminId}`;
            await tx.$executeRaw`UPDATE \`mutirao\` SET \`adminId\` = NULL WHERE \`adminId\` = ${adminId}`;
            await tx.$executeRaw`UPDATE \`project\` SET \`adminId\` = NULL WHERE \`adminId\` = ${adminId}`;
            await tx.$executeRaw`UPDATE \`memory\` SET \`adminId\` = NULL WHERE \`adminId\` = ${adminId}`;
            await tx.$executeRaw`UPDATE \`document\` SET \`adminId\` = NULL WHERE \`adminId\` = ${adminId}`;
            await tx.$executeRaw`UPDATE \`minimuseumitem\` SET \`adminId\` = NULL WHERE \`adminId\` = ${adminId}`;
            await tx.aDM.delete({ where: { id: adminId } });
        });
    } catch (error) {
        if (error?.message === 'ULTIMO_ADMIN') {
            return { success: false, error: 'Não é possível excluir o último administrador ativo.' };
        }
        if (error?.message === 'ADMIN_NAO_ENCONTRADO') {
            return { success: false, error: 'Este administrador não foi encontrado.' };
        }

        console.error('Erro ao excluir administrador:', error);
        return { success: false, error: 'Não foi possível excluir o administrador. Tente novamente.' };
    }

    revalidatePath('/admin/gerenciarEquipe');
    revalidatePath('/admin/meuPerfil');

    if (adminId === currentAdminId) {
        await deleteSession();
        redirect('/admin/login');
    }

    return { success: true };
}

export async function getOperatingHoursAction() {
    const currentAdminId = await getCurrentAdminId();
    if (!currentAdminId) {
        return { hours: null, error: 'Sua sessão expirou. Entre novamente para consultar o horário.' };
    }

    try {
        const hours = await getOperatingHours();
        return {
            hours: hours ? {
                currentStatus: hours.currentStatus,
                openingTime: hours.openingTime,
                closingTime: hours.closingTime,
                additionalNotes: hours.additionalNotes ?? '',
            } : null,
            error: null,
        };
    } catch (error) {
        console.error('Erro ao carregar horário:', error);
        return { hours: null, error: databaseFailure(error, 'o horário de funcionamento') };
    }
}

export async function saveOperatingHoursAction(_prevState, formData) {
    const currentAdminId = await getCurrentAdminId();
    if (!currentAdminId) {
        return { error: 'Sua sessão expirou. Entre novamente para salvar o horário.' };
    }

    const validation = operatingHoursSchema.safeParse({
        currentStatus: formData.get('currentStatus'),
        openingTime: formData.get('openingTime'),
        closingTime: formData.get('closingTime'),
        additionalNotes: formData.get('additionalNotes'),
    });
    if (!validation.success) {
        return {
            errors: validation.error.flatten().fieldErrors,
            message: 'Confira o status e os horários informados.',
        };
    }

    try {
        await saveOperatingHours(validation.data);
        await logAdminAction(currentAdminId, 'ATUALIZOU HORARIO DE FUNCIONAMENTO');
        revalidatePath('/admin/horarioFuncionamento');
        revalidatePath('/');
        return { success: true, message: 'Horário de funcionamento salvo.' };
    } catch (error) {
        console.error('Erro ao salvar horário de funcionamento:', error);
        return { error: databaseFailure(error, 'o horário de funcionamento') };
    }
}

export async function postNewsActions(_prevState, formData) {
    const currentAdminId = await getCurrentAdminId();

    if (!currentAdminId) {
        return { error: 'Sessão inválida. Faça login novamente.' };
    }

    const rawData = {
        title: formData.get('title'),
        content: formData.get('content'),
        videoUrl: formData.get('videoUrl'),
        requiresReview: formData.get('requiresReview'),
    };

    const validation = createNewsSchema.safeParse(rawData);

    if (!validation.success) {
        return validationFailure(validation);
    }

    const coverFile = formData.get('coverImage');

    if (!coverFile || typeof coverFile === 'string' || coverFile.size === 0) {
        return {
            errors: { coverImage: ['A imagem de capa é obrigatória.'] },
            message: 'Revise os campos indicados e tente novamente.',
        };
    }

    if (!isImageFile(coverFile)) {
        return {
            errors: { coverImage: ['A capa precisa ser um arquivo de imagem (PNG, JPEG, WebP, GIF ou AVIF).'] },
            message: 'Revise os campos indicados e tente novamente.',
        };
    }

    let coverPath;
    try {
        coverPath = await saveFileLocally(coverFile, 'newsCover');
    } catch (error) {
        console.error('Erro ao salvar imagem de capa:', error);
        return {
            errors: { coverImage: ['Não foi possível salvar a imagem de capa.'] },
            message: 'Revise os campos indicados e tente novamente.',
        };
    }

    const galleryFiles = formData.getAll('galleryImages');
    const imageUrls = [];

    for (const file of galleryFiles) {
        if (file && file.size > 0) {
            const path = await saveFileLocally(file, 'newsImage');
            if (path) imageUrls.push(path);
        }
    }

    try {
        await createNews({
            ...validation.data,
            status: validation.data.requiresReview ? 'PENDING' : 'APPROVED',
            coverImage: coverPath,
            adminId: currentAdminId,
            images: imageUrls,
        });
        await logAdminAction(currentAdminId, "POST NEWS");
    } catch (error) {
        console.error('Erro ao cadastrar notícia:', error);
        return { error: databaseFailure(error, 'a notícia') };
    }

    revalidatePath('/admin/noticias');
    revalidatePath('/noticias');
    if (validation.data.requiresReview) {
        revalidatePath('/admin/pendencias');
    }
    return {
        success: true,
        message: validation.data.requiresReview
            ? 'Notícia enviada para análise com sucesso!'
            : 'Notícia publicada com sucesso!',
        timestamp: Date.now(),
    };
}

export async function postMutiraoAction(_prevState, formData) {
    const currentAdminId = await getCurrentAdminId();

    if (!currentAdminId) {
        return { error: 'Sessão inválida. Faça login novamente.' };
    }

    const rawData = {
        name: formData.get('name'),
        type: formData.get('type'),
        date: formData.get('date'),
        time: formData.get('time'),
        location: formData.get('location'),
        environment: formData.get('environment'),
        description: formData.get('description'),
    };

    const validation = createMutiraoSchema.safeParse(rawData);
    const coverFile = formData.get('coverImage');
    const coverError = validateCoverImageFile(coverFile);
    const errors = mergeValidationErrors(validation, { coverImage: coverError });

    if (errors) {
        return {
            errors,
            message: 'Revise os campos indicados e tente novamente.',
        };
    }

    let coverPath;
    try {
        coverPath = await saveFileLocally(coverFile, 'mutiraoCover');
    } catch (error) {
        console.error('Erro ao salvar imagem de capa:', error);
        return {
            errors: { coverImage: ['Não foi possível salvar a imagem de capa.'] },
            message: 'Revise os campos indicados e tente novamente.',
        };
    }

    try {
        await postMutirao({
            ...validation.data,
            type: validation.data.type.toUpperCase(),
            date: new Date(`${validation.data.date}T12:00:00.000Z`),
            environment: validation.data.environment.toUpperCase(),
            coverImage: coverPath,
            adminId: currentAdminId
        });
        await logAdminAction(currentAdminId, "POST MUTIRAO");
    } catch (err) {
        console.error('Erro ao cadastrar mutirao:', err);
        return { error: databaseFailure(err, 'o mutirão') };
    }

    revalidatePath('/admin/multiroes');
    revalidatePath('/mutirao');
    return {
        success: true,
        message: 'Mutirão publicado com sucesso!',
        timestamp: Date.now(),
    };
}

export async function postProjectAction(_prevState, formData) {
    const currentAdminId = await getCurrentAdminId();
    if (!currentAdminId) {
        return { error: 'Sessão expirada. Faça login novamente.' };
    }

    const rawData = {
        title: formData.get('title'),
        coordinator: formData.get('coordinator'),
        objective: formData.get('objective'),
        content: formData.get('content'),
        videoUrl: formData.get('videoUrl'),
        pdfUrl: formData.get('pdfUrl'),
        requiresReview: formData.get('requiresReview'),
    };

    const validation = createProjetoSchema.safeParse(rawData);
    const coverFile = formData.get('coverImage');
    const coverError = validateCoverImageFile(coverFile);
    const galleryFiles = formData.getAll('galleryImages').filter(hasUploadedFile);
    const galleryError = !galleryFiles.every(isImageFile)
        ? 'A galeria aceita somente arquivos de imagem.'
        : null;

    const rawPdfUrl = String(formData.get('pdfUrl') ?? '').trim();
    let pdfError = null;
    if (rawPdfUrl) {
        try {
            new URL(rawPdfUrl);
        } catch {
            pdfError = 'Informe um link válido para o PDF (ex: https://...).';
        }
    }

    const errors = mergeValidationErrors(validation, {
        coverImage: coverError,
        galleryImages: galleryError,
        pdfUrl: pdfError,
    });

    if (errors) {
        return {
            errors,
            message: 'Revise os campos indicados e tente novamente.',
        };
    }

    let coverPath;
    try {
        coverPath = await saveFileLocally(coverFile, 'projectsCover');
    } catch (error) {
        console.error('Erro ao salvar imagem de capa:', error);
        return {
            errors: { coverImage: ['Não foi possível salvar a imagem de capa.'] },
            message: 'Revise os campos indicados e tente novamente.',
        };
    }

    const imageUrls = [];
    try {
        for (const file of galleryFiles) {
            const path = await saveFileLocally(file, 'projectsImages');
            if (path) imageUrls.push(path);
        }
    } catch (error) {
        console.error('Erro ao salvar fotos da galeria:', error);
        return {
            errors: { galleryImages: ['Não foi possível salvar as imagens da galeria.'] },
            message: 'Revise os campos indicados e tente novamente.',
        };
    }

    try {
        await postProjects({
            ...validation.data,
            bodyContent: validation.data.content,
            pdfUrl: rawPdfUrl || null,
            status: validation.data.requiresReview ? 'PENDING' : 'APPROVED',
            coverImage: coverPath,
            adminId: currentAdminId,
            images: imageUrls,
        });
        await logAdminAction(currentAdminId, "POST PROJECTS");
    } catch (error) {
        console.error('Erro ao cadastrar projeto', error);
        return { error: databaseFailure(error, 'o projeto') };
    }

    revalidatePath('/admin/projetos');
    revalidatePath('/projetos');
    if (validation.data.requiresReview) {
        revalidatePath('/admin/pendencias');
    }
    return {
        success: true,
        message: validation.data.requiresReview
            ? 'Projeto enviado para análise com sucesso!'
            : 'Projeto publicado com sucesso!',
        timestamp: Date.now(),
    };
}

export async function postMemoriasCaicarasAction(_prevState, formData) {
    let values = {};
    try {
        values = getFormTextValues(formData);
        const currentAdminId = await getCurrentAdminId();
        if (!currentAdminId) {
            return { error: 'Sessão expirada. Faça login novamente.', values };
        }

        const validation = createMemoriaSchema.safeParse(values);
        const coverFile = formData.get('coverImage');
        const coverError = validateCoverImageFile(coverFile);
        const galleryFiles = formData.getAll('galleryImages').filter(hasUploadedFile);
        const galleryError = !galleryFiles.every(isImageFile)
            ? 'A galeria aceita somente arquivos de imagem.'
            : null;
        const errors = mergeValidationErrors(validation, {
            coverImage: coverError,
            galleryImages: galleryError,
        });

        if (errors) {
            return {
                errors,
                message: 'Revise os campos indicados e tente novamente.',
                values,
            };
        }

        const coverPath = await saveFileLocally(coverFile, 'memoriasCover');
        const imageUrls = await Promise.all(
            galleryFiles.map((file) => saveFileLocally(file, 'memoriasImages')),
        );

        await postMemoriasCaicaras({
            ...validation.data,
            coverImage: coverPath,
            adminId: currentAdminId,
            images: imageUrls.filter(Boolean),
        });
        await logAdminAction(currentAdminId, 'Post Memorias caiçaras');

        revalidatePath('/admin/memoriasCaicaras');
        revalidatePath('/memoriasCaicaras');
        return {
            success: true,
            message: 'Memória publicada com sucesso!',
            timestamp: Date.now(),
        };
    } catch (error) {
        console.error('Erro ao cadastrar memória caiçara:', error);
        const errorMessage = error?.code
            ? databaseFailure(error, 'a memória caiçara')
            : 'Não foi possível publicar a memória. Confira os dados e os arquivos e tente novamente.';
        return { error: errorMessage, values };
    }
}

export async function postMiniMuseuItemAction(_prevState, formData) {
    const currentAdminId = await getCurrentAdminId();
    if (!currentAdminId) {
        return { error: 'Sessão expirada. Faça login novamente.' };
    }

    const rawData = {
        title: formData.get('title'),
        description: formData.get('description'),
    };

    const validation = createMiniMuseuSchema.safeParse(rawData);
    const coverFile = formData.get('coverImage');
    const coverError = validateCoverImageFile(coverFile, 'A imagem do item é obrigatória.');
    const errors = mergeValidationErrors(validation, { coverImage: coverError });

    if (errors) {
        return {
            errors,
            message: 'Revise os campos indicados e tente novamente.',
        };
    }

    let coverPath;
    try {
        coverPath = await saveFileLocally(coverFile, 'MiniMuseuImages');
    } catch (error) {
        console.error('Erro ao salvar imagem do item:', error);
        return {
            errors: { coverImage: ['Não foi possível salvar a imagem do item.'] },
            message: 'Revise os campos indicados e tente novamente.',
        };
    }

    try {
        await postMiniMuseuItem({
            ...validation.data,
            imageUrl: coverPath,
            adminId: currentAdminId,
        });
        await logAdminAction(currentAdminId, "Post mini museu");
    } catch (error) {
        console.error('Erro ao cadastrar mini museu', error);
        return { error: databaseFailure(error, 'o item do Mini-Museu') };
    }

    revalidatePath('/admin/miniMuseu');
    revalidatePath('/miniMuseu');
    return {
        success: true,
        message: 'Item do Mini-Museu publicado com sucesso!',
        timestamp: Date.now(),
    };
}

export async function postDocumentAction(_prevState, formData) {
    const currentAdminId = await getCurrentAdminId();
    if (!currentAdminId) {
        return { error: 'Sessão expirada. Faça login novamente.' };
    }

    const rawData = {
        title: formData.get('title'),
        description: formData.get('description'),
    };

    const validation = createDocumentoSchema.safeParse(rawData);
    const file = formData.get('file');
    let fileError = null;
    if (!hasUploadedFile(file)) {
        fileError = 'O arquivo PDF é obrigatório.';
    } else if (!isPdfFile(file)) {
        fileError = 'Envie um arquivo PDF válido.';
    }
    const errors = mergeValidationErrors(validation, { file: fileError });

    if (errors) {
        return {
            errors,
            message: 'Revise os campos indicados e tente novamente.',
        };
    }

    let fileUrl;
    try {
        fileUrl = await saveFileLocally(file, 'documents');
    } catch (error) {
        console.error('Erro ao salvar arquivo PDF:', error);
        return {
            errors: { file: ['Não foi possível salvar o arquivo PDF.'] },
            message: 'Revise os campos indicados e tente novamente.',
        };
    }

    try {
        await postDocumentPost({
            name: validation.data.title,
            description: validation.data.description,
            fileUrl,
            adminId: currentAdminId,
        });
        await logAdminAction(currentAdminId, "POST DOCUMENT");
    } catch (error) {
        console.error('Erro ao cadastrar documento', error);
        return { error: databaseFailure(error, 'o documento') };
    }

    revalidatePath('/admin/documentos');
    return {
        success: true,
        message: 'Documento publicado com sucesso!',
        timestamp: Date.now(),
    };
}