import { z } from "zod"

export const bookingSchema =
  z.object({
    barberId: z.string(),

    serviceId: z.string(),

    bookingDate: z.string(),

    bookingTime: z.string(),
  })