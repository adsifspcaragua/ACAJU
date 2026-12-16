'use server';
import { createNews, deleteAdminPublication, getAdminPendingPublications, getAdminPublications, getOperatingHours, postMutirao, postProjects, postMemoriasCaicaras, postMiniMuseuItem, postDocumentPost, reviewAdminPublication, saveOperatingHours, updateAdminPublication } from '@/./services/admServies';
import { createNewsSchema, createMutiraoSchema, createProjetoSchema, createMemoriaSchema, createMiniMuseuSchema, createDocumentoSchema } from '@/schemas/admSchema';
import { operatingHoursSchema, updatePublicationSchemas } from '@/schemas/admSchema';
import { decrypt } from '../lib/session'
import { saveFileLocally } from '@/lib/upload';
import { logAdminAction } from '@/lib/logger';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers'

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
        return { success: true, id: `${category}-${id}` };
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
        if (!validation.success) {
            return {
                error: 'Confira os campos da publicação e tente novamente.',
                errors: validation.error.flatten().fieldErrors,
                values,
            };
        }

        const media = {};
        const coverFile = formData.get('coverImage');
        const coverFolders = {
            'Notícia': 'newsCover',
            'Mutirão': 'mutiraoCover',
            'Projeto': 'projectsCover',
            'Memória Caiçara': 'memoriasCover',
            'Mini-Museu': 'MiniMuseuImages',
        };

        if (hasUploadedFile(coverFile)) {
            if (!isImageFile(coverFile)) {
                return {
                    error: 'A capa precisa ser um arquivo de imagem (PNG, JPEG, WebP, GIF ou AVIF).',
                    errors: { coverImage: ['A capa precisa ser um arquivo de imagem (PNG, JPEG, WebP, GIF ou AVIF).'] },
                    values,
                };
            }

            let coverPath;
            try {
                coverPath = await saveFileLocally(coverFile, coverFolders[category]);
            } catch (error) {
                console.error('Erro ao salvar imagem de capa da publicação:', error);
                return {
                    error: 'Não foi possível salvar a imagem de capa.',
                    errors: { coverImage: ['Não foi possível salvar a imagem de capa.'] },
                    values,
                };
            }
            if (category === 'Mini-Museu') media.imageUrl = coverPath;
            else media.coverImage = coverPath;
        }

        const galleryFiles = formData.getAll('galleryImages').filter(hasUploadedFile);
        if (galleryFiles.length > 0) {
            if (!galleryFiles.every(isImageFile)) {
                return {
                    error: 'A galeria aceita somente arquivos de imagem.',
                    errors: { galleryImages: ['A galeria aceita somente arquivos de imagem.'] },
                    values,
                };
            }

            const galleryFolders = {
                'Notícia': 'newsImage',
                'Projeto': 'projectsImages',
                'Memória Caiçara': 'memoriasImages',
            };
            if (!galleryFolders[category]) {
                return { error: 'Esta categoria não possui galeria de imagens.', values };
            }
            try {
                media.galleryImages = await Promise.all(
                    galleryFiles.map((file) => saveFileLocally(file, galleryFolders[category])),
                );
            } catch (error) {
                console.error('Erro ao salvar imagens da galeria da publicação:', error);
                return {
                    error: 'Não foi possível salvar as imagens da galeria.',
                    errors: { galleryImages: ['Não foi possível salvar as imagens da galeria.'] },
                    values,
                };
            }
        }

        const documentFile = formData.get('file');
        if (hasUploadedFile(documentFile)) {
            if (category !== 'Documentos') {
                return { error: 'O arquivo PDF só pode ser alterado na categoria Documentos.', values };
            }
            if (!isPdfFile(documentFile)) {
                return {
                    error: 'O novo arquivo precisa estar no formato PDF.',
                    errors: { file: ['O novo arquivo precisa estar no formato PDF.'] },
                    values,
                };
            }
            try {
                media.fileUrl = await saveFileLocally(documentFile, 'documents');
            } catch (error) {
                console.error('Erro ao salvar o arquivo PDF da publicação:', error);
                return {
                    error: 'Não foi possível salvar o arquivo PDF.',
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
            message: 'Publicação atualizada.',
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
        if (category === 'Memória Caiçara') {
            revalidatePath('/memoriasCaicaras');
        }
        return { success: true };
    } catch (error) {
        console.error('Erro ao excluir publicação:', error);
        return { success: false, error: databaseFailure(error, 'a publicação') };
    }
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
        return {
            success: true,
            message: 'Horário de funcionamento salvo.',
            timestamp: Date.now(),
        };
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

    const galleryFiles = formData.getAll('galleryImages').filter(hasUploadedFile);
    if (!galleryFiles.every(isImageFile)) {
        return {
            errors: { galleryImages: ['A galeria aceita somente arquivos de imagem.'] },
            message: 'Revise os campos indicados e tente novamente.',
        };
    }
    const imageUrls = [];

    try {
        for (const file of galleryFiles) {
            const path = await saveFileLocally(file, 'newsImage');
            if (path) imageUrls.push(path);
        }
    } catch (error) {
        console.error('Erro ao salvar imagens da galeria da notícia:', error);
        return {
            error: 'Não foi possível salvar as imagens da galeria.',
            errors: { galleryImages: ['Não foi possível salvar as imagens da galeria.'] },
        };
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
    return {
        success: true,
        message: 'Notícia publicada com sucesso!',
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

    if (!validation.success) {
        return validationFailure(validation);
    }

    const coverFile = formData.get('coverImage');

    if (!coverFile || typeof coverFile === 'string' || coverFile.size === 0) {
        return {
            error: "A imagem de capa é obrigatória.",
            errors: { coverImage: ["A imagem de capa é obrigatória."] },
        };
    }
    if (!isImageFile(coverFile)) {
        return {
            error: "A capa precisa ser um arquivo de imagem válido.",
            errors: { coverImage: ["A capa precisa ser um arquivo de imagem válido."] },
        };
    }

    let coverPath;
    try {
        coverPath = await saveFileLocally(coverFile, 'mutiraoCover');
    } catch (error) {
        console.error('Erro ao salvar imagem do mutirão:', error);
        return {
            error: 'Não foi possível salvar a imagem de capa.',
            errors: { coverImage: ['Não foi possível salvar a imagem de capa.'] },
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
        requiresReview: formData.get('requiresReview'),
    };

    const validation = createProjetoSchema.safeParse(rawData);

    if (!validation.success)
        return validationFailure(validation);

    const coverFile = formData.get('coverImage');

    if (!coverFile || typeof coverFile === 'string' || coverFile.size === 0) {
        return {
            error: "A imagem de capa é obrigatória.",
            errors: { coverImage: ["A imagem de capa é obrigatória."] },
        };
    }
    if (!isImageFile(coverFile)) {
        return {
            error: "A capa precisa ser um arquivo de imagem válido.",
            errors: { coverImage: ["A capa precisa ser um arquivo de imagem válido."] },
        };
    }

    let coverPath;
    try {
        coverPath = await saveFileLocally(coverFile, 'projectsCover');
    } catch (error) {
        console.error('Erro ao salvar imagem de capa do projeto:', error);
        return {
            error: 'Não foi possível salvar a imagem de capa.',
            errors: { coverImage: ['Não foi possível salvar a imagem de capa.'] },
        };
    }

    const galleryFiles = formData.getAll('galleryImages').filter(hasUploadedFile);
    if (!galleryFiles.every(isImageFile)) {
        return {
            error: 'A galeria aceita somente arquivos de imagem.',
            errors: { galleryImages: ['A galeria aceita somente arquivos de imagem.'] },
        };
    }
    const imageUrls = [];

    for (const file of galleryFiles) {
        try {
            const path = await saveFileLocally(file, 'projectsImages');
            if (path) imageUrls.push(path);
        } catch (error) {
            console.error('Erro ao salvar imagem da galeria do projeto:', error);
            return {
                error: 'Não foi possível salvar as imagens da galeria.',
                errors: { galleryImages: ['Não foi possível salvar as imagens da galeria.'] },
            };
        }
    }

    try {
        await postProjects({
            ...validation.data,
            bodyContent: validation.data.content,
            status: validation.data.requiresReview ? 'PENDING' : 'APPROVED',
            coverImage: coverPath,
            adminId: currentAdminId,
            images: imageUrls,
        })
        await logAdminAction(currentAdminId, "POST PROJECTS")
    } catch (error) {
        console.error('Erro ao cadastrar projeto', error);
        return { error: databaseFailure(error, 'o projeto') };
    }

    revalidatePath('/admin/projetos');
    revalidatePath('/projetos');
    return {
        success: true,
        message: 'Projeto publicado com sucesso!',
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
        if (!validation.success) {
            return {
                error: 'Confira os campos da memória e tente novamente.',
                errors: validation.error.flatten().fieldErrors,
                values,
            };
        }

        const coverFile = formData.get('coverImage');
        if (!hasUploadedFile(coverFile)) {
            return {
                error: 'A imagem de capa é obrigatória.',
                errors: { coverImage: ['A imagem de capa é obrigatória.'] },
                values,
            };
        }
        if (!isImageFile(coverFile)) {
            return {
                error: 'A imagem de capa precisa ser um arquivo de imagem válido.',
                errors: { coverImage: ['A imagem de capa precisa ser um arquivo de imagem válido.'] },
                values,
            };
        }

        let coverPath;
        try {
            coverPath = await saveFileLocally(coverFile, 'memoriasCover');
        } catch (error) {
            console.error('Erro ao salvar a capa da memória caiçara:', error);
            return {
                error: 'Não foi possível salvar a imagem de capa.',
                errors: { coverImage: ['Não foi possível salvar a imagem de capa.'] },
                values,
            };
        }
        const galleryFiles = formData.getAll('galleryImages').filter(hasUploadedFile);
        if (!galleryFiles.every(isImageFile)) {
            return {
                error: 'A galeria aceita somente arquivos de imagem.',
                errors: { galleryImages: ['A galeria aceita somente arquivos de imagem.'] },
                values,
            };
        }

        let imageUrls;
        try {
            imageUrls = await Promise.all(
                galleryFiles.map((file) => saveFileLocally(file, 'memoriasImages')),
            );
        } catch (error) {
            console.error('Erro ao salvar imagens da galeria da memória caiçara:', error);
            return {
                error: 'Não foi possível salvar as imagens da galeria.',
                errors: { galleryImages: ['Não foi possível salvar as imagens da galeria.'] },
                values,
            };
        }

        await postMemoriasCaicaras({
            ...validation.data,
            coverImage: coverPath,
            adminId: currentAdminId,
            images: imageUrls.filter(Boolean),
        });
        await logAdminAction(currentAdminId, 'Post Memorias caiçaras');

        revalidatePath('/admin/memoriasCaicaras');
        revalidatePath('/memoriasCaicaras');
    } catch (error) {
        console.error('Erro ao cadastrar memória caiçara:', error);
        const errorMessage = error?.code
            ? databaseFailure(error, 'a memória caiçara')
            : 'Não foi possível publicar a memória. Confira os dados e os arquivos e tente novamente.';
        return { error: errorMessage, values };
    }

    return {
        success: true,
        message: 'Memória Caiçara publicada com sucesso!',
        timestamp: Date.now(),
    };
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

    if (!validation.success)
        return validationFailure(validation);

    const coverFile = formData.get('coverImage');
    if (!coverFile || typeof coverFile === 'string' || coverFile.size === 0) {
        return {
            error: 'A imagem do item é obrigatória.',
            errors: { coverImage: ['A imagem do item é obrigatória.'] },
        };
    }
    if (!isImageFile(coverFile)) {
        return {
            error: 'A imagem do item precisa ser um arquivo de imagem válido.',
            errors: { coverImage: ['A imagem do item precisa ser um arquivo de imagem válido.'] },
        };
    }
    let coverPath;
    try {
        coverPath = await saveFileLocally(coverFile, 'MiniMuseuImages');
    } catch (error) {
        console.error('Erro ao salvar a imagem do Mini-Museu:', error);
        return {
            error: 'Não foi possível salvar a imagem do item.',
            errors: { coverImage: ['Não foi possível salvar a imagem do item.'] },
        };
    }

    try {
        await postMiniMuseuItem({
            ...validation.data,
            imageUrl: coverPath,
            adminId: currentAdminId,
        });
        await logAdminAction(currentAdminId, "Post mini museu")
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

    if (!validation.success)
        return validationFailure(validation);

    const file = formData.get('file');
    if (!file || typeof file === 'string' || file.size === 0) {
        return {
            error: 'O arquivo PDF é obrigatório.',
            errors: { file: ['O arquivo PDF é obrigatório.'] },
        };
    }
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        return {
            error: 'Envie um arquivo PDF válido.',
            errors: { file: ['Envie um arquivo PDF válido.'] },
        };
    }
    let fileUrl;
    try {
        fileUrl = await saveFileLocally(file, 'documents');
    } catch (error) {
        console.error('Erro ao salvar o arquivo PDF:', error);
        return {
            error: 'Não foi possível salvar o arquivo PDF.',
            errors: { file: ['Não foi possível salvar o arquivo PDF.'] },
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