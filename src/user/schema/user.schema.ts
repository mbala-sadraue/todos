import { z } from 'zod';

export const userCreateSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.email(),
  role: z.array(z.string()).min(1), // ← aqui é o ponto importante
});

export type CreateUserDto = z.infer<typeof userCreateSchema>;