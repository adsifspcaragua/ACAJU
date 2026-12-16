import { z } from 'zod';

const requiresReviewSchema = z
    .enum(['on', 'off'])
    .optional()
    .transform((val) => val === 'on');

const youtubeUrlSchema = z
    .string()
    .trim()
    .optional()
    .refine(
        (val) => !val || val.includes('youtube.com') || val.includes('youtu.be'),
        { message: 'Insira um link válido do YouTube.' }
    );

const memorySexoSchema = z.preprocess(
    (value) => value === '' ? null : value,
    z.enum(['M', 'F']).nullable().optional(),
);

const mutiraoDateSchema = z
    .string({ required_error: 'A data é obrigatória.' })
    .min(1, { message: 'Informe a data do mutirão.' })
    .refine((value) => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
        const [year, month, day] = value.split('-').map(Number);
        const date = new Date(Date.UTC(year, month - 1, day));
        return (
            date.getUTCFullYear() === year &&
            date.getUTCMonth() === month - 1 &&
            date.getUTCDate() === day &&
            value >= '2020-01-01' &&
            value <= '2099-12-31'
        );
    }, { message: 'Informe uma data válida entre 2020 e 2099.' });



export const createNewsSchema = z.object({
    title: z
        .string({ required_error: 'O título é obrigatório.' })
        .trim()
        .min(3, { message: 'O título deve ter no mínimo 3 caracteres.' })
        .max(255, { message: 'O título é muito longo.' }),

    content: z
        .string({ required_error: 'O conteúdo é obrigatório.' })
        .trim()
        .min(10, { message: 'O conteúdo deve ter no mínimo 10 caracteres.' }),

    videoUrl: youtubeUrlSchema,

    requiresReview: requiresReviewSchema,
});



export const createMutiraoSchema = z.object({
    name: z
        .string({ required_error: 'O nome do mutirão é obrigatório.' })
        .trim()
        .min(3, { message: 'O nome deve ter no mínimo 3 caracteres.' }),

    type: z.enum(['limpeza', 'plantio', 'outro'], {
        error: 'Selecione um tipo válido de mutirão.',
    }),

    date: mutiraoDateSchema,

    time: z
        .string({ required_error: 'O horário é obrigatório.' })
        .min(1, { message: 'Informe o horário do mutirão.' }),

    location: z
        .string({ required_error: 'O local é obrigatório.' })
        .trim()
        .min(3, { message: 'Informe o local completo.' }),

    environment: z.enum(['praia', 'rio', 'mangue', 'restinga', 'urbano'], {
        error: 'Selecione um ambiente válido.',
    }),

    description: z
        .string({ required_error: 'A descrição curta é obrigatória.' })
        .trim()
        .min(10, { message: 'A descrição deve ter no mínimo 10 caracteres.' }),

});



export const createProjetoSchema = z.object({
    title: z
        .string({ required_error: 'O título do projeto é obrigatório.' })
        .trim()
        .min(3, { message: 'O título deve ter no mínimo 3 caracteres.' }),

    coordinator: z
        .string({ required_error: 'O nome do coordenador é obrigatório.' })
        .trim()
        .min(3, { message: 'Informe o nome do coordenador.' }),

    objective: z
        .string({ required_error: 'O objetivo é obrigatório.' })
        .trim()
        .min(10, { message: 'Descreva o objetivo de forma breve.' }),

    content: z
        .string({ required_error: 'O corpo do projeto é obrigatório.' })
        .trim()
        .min(20, { message: 'O texto detalhado do projeto deve ser mais completo.' }),

    videoUrl: youtubeUrlSchema,

    requiresReview: requiresReviewSchema,
});



export const createMemoriaSchema = z.object({
    title: z
        .string({ required_error: 'O título da memória é obrigatório.' })
        .trim()
        .min(3, { message: 'O título/figura homenageada deve ter no mínimo 3 caracteres.' }),

    content: z
        .string({ required_error: 'O conteúdo da memória é obrigatório.' })
        .trim()
        .min(15, { message: 'O conteúdo da memória deve ter no mínimo 15 caracteres.' }),

    sexo: memorySexoSchema,
    legendaFoto: z.string().trim().transform((value) => value || null).optional(),
    textoSecundario: z.string().trim().transform((value) => value || null).optional(),
    videoUrl: youtubeUrlSchema
});

export const createMiniMuseuSchema = z.object({
    title: z
        .string({ required_error: 'O título do item é obrigatório.' })
        .trim()
        .min(3, { message: 'O título deve ter no mínimo 3 caracteres.' }),

    description: z
        .string({ required_error: 'A descrição é obrigatória.' })
        .trim()
        .min(1, { message: 'A descrição é obrigatória.' }),
});



export const createDocumentoSchema = z.object({
    title: z
        .string({ required_error: 'O nome do documento é obrigatório.' })
        .trim()
        .min(3, { message: 'O nome do documento deve ter no mínimo 3 caracteres.' }),

    description: z
        .string({ required_error: 'A descrição é obrigatória.' })
        .trim()
        .min(10, { message: 'Forneça uma breve descrição do documento.' }),
});

const publicationTitleSchema = z.string().trim()
    .min(3, { message: 'O título deve ter no mínimo 3 caracteres.' })
    .max(255, { message: 'O título deve ter no máximo 255 caracteres.' });

const publicationDescriptionSchema = z.string().trim()
    .min(10, { message: 'O conteúdo deve ter no mínimo 10 caracteres.' });

export const updatePublicationSchemas = {
    'Notícia': z.object({
        title: publicationTitleSchema,
        content: publicationDescriptionSchema,
        videoUrl: youtubeUrlSchema,
    }),
    'Mutirão': z.object({
        name: publicationTitleSchema,
        type: z.enum(['limpeza', 'plantio', 'outro'], { error: 'Selecione um tipo válido de mutirão.' }),
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: 'Informe uma data válida.' }),
        time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, { message: 'Informe um horário válido.' }),
        location: z.string().trim().min(3, { message: 'Informe o local.' }),
        environment: z.enum(['praia', 'rio', 'mangue', 'restinga', 'urbano'], { error: 'Selecione um ambiente válido.' }),
        description: publicationDescriptionSchema,
    }),
    'Projeto': z.object({
        title: publicationTitleSchema,
        coordinator: z.string().trim().min(3, { message: 'Informe o nome do coordenador.' }),
        objective: publicationDescriptionSchema,
        bodyContent: publicationDescriptionSchema,
        videoUrl: youtubeUrlSchema,
    }),
    'Memória Caiçara': z.object({
        title: publicationTitleSchema,
        content: publicationDescriptionSchema,
        sexo: memorySexoSchema,
        legendaFoto: z.string().trim().transform((value) => value || null).optional(),
        textoSecundario: z.string().trim().transform((value) => value || null).optional(),
        videoUrl: youtubeUrlSchema,
    }),
    'Mini-Museu': z.object({
        title: publicationTitleSchema,
        description: z.string({ required_error: 'A descrição é obrigatória.' }).trim().min(1, { message: 'A descrição é obrigatória.' }),
    }),
    'Documentos': z.object({
        name: publicationTitleSchema,
        description: publicationDescriptionSchema,
    }),
};

export const operatingHoursSchema = z.object({
    currentStatus: z.enum(['ABERTO', 'FECHADO', 'MANUTENCAO']),
    openingTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, { message: 'Informe um horário de abertura válido.' }),
    closingTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, { message: 'Informe um horário de fechamento válido.' }),
    additionalNotes: z.string().trim().optional(),
});