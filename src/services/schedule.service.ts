import { prisma } from "../lib/prisma"

export const getSchedulesService =
  async () => {
    return await prisma.schedule.findMany({
      include: {
        barber: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    })
  }

export const createScheduleService =
  async (
    barberId: string,
    date: string,
    startTime: string,
    endTime: string
  ) => {
    return await prisma.schedule.create({
      data: {
        barberId,

        date: new Date(date),

        startTime,

        endTime,
      },
    })
  }

export const updateScheduleService =
  async (
    id: string,
    data: any
  ) => {
    return await prisma.schedule.update({
      where: {
        id,
      },

      data,
    })
  }

export const deleteScheduleService =
  async (id: string) => {
    return await prisma.schedule.delete({
      where: {
        id,
      },
    })
  }