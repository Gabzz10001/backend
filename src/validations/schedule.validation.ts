import { z } from "zod"

export const scheduleSchema =
  z.object({
    barberId: z.string(),

    date: z.string(),

    startTime: z.string(),

    endTime: z.string(),
  })