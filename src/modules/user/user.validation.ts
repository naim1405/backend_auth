import { z } from 'zod';

const userUpdateSchema = z.object({
    fullName: z.string().optional(),
    avatar: z.string().optional(),
});

export const userValidation = { userUpdateSchema };
