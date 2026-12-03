import { z } from 'zod';

export const createLeadSchema = z.object({
  name: z.string().trim().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().trim().pipe(z.email('E-mail inválido')),
  phone: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined)),
  serviceType: z.string().trim().min(1, 'Tipo de serviço é obrigatório'),
  notes: z
    .string()
    .trim()
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined)),
});

export type CreateLeadDto = z.infer<typeof createLeadSchema>;
