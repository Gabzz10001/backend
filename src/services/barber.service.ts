import { prisma } from "../lib/prisma"

export const getBarbersService =
  async () => {
    return await prisma.barber.findMany({
      orderBy: {
        createdAt: "desc",
      },
    })
  }

export const getBarberByIdService =
  async (id: string) => {
    return await prisma.barber.findUnique({
      where: {
        id,
      },
    })
  }

export const createBarberService =
  async (
    name: string,
    image: string,
    experience: number
  ) => {
    return await prisma.barber.create({
      data: {
        name,
        image,
        experience,
      },
    })
  }

export const updateBarberService =
  async (
    id: string,
    data: any
  ) => {
    return await prisma.barber.update({
      where: {
        id,
      },
      data,
    })
  }

export const deleteBarberService =
  async (id: string) => {
    return await prisma.barber.delete({
      where: {
        id,
      },
    })
  }