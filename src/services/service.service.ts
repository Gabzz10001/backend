import { prisma } from "../lib/prisma"

export const getServicesService =
  async () => {
    return await prisma.service.findMany({
      orderBy: {
        createdAt: "desc",
      },
    })
  }

export const getServiceByIdService =
  async (id: string) => {
    return await prisma.service.findUnique({
      where: {
        id,
      },
    })
  }

export const createServiceService =
  async (
    name: string,
    price: number,
    duration: number
  ) => {
    return await prisma.service.create({
      data: {
        name,
        price,
        duration,
      },
    })
  }

export const updateServiceService =
  async (
    id: string,
    data: any
  ) => {
    return await prisma.service.update({
      where: {
        id,
      },

      data,
    })
  }

export const deleteServiceService =
  async (id: string) => {
    return await prisma.service.delete({
      where: {
        id,
      },
    })
  }