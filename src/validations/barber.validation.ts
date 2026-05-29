import { z } from "zod"

export const barberSchema = z.object({
  name: z.string().min(3),
  image: z.string().optional(),
  experience: z.number().min(0),
})