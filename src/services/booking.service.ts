import { prisma } from "../lib/prisma"

export const createBookingService =
  async (
    userId: string,
    barberId: string,
    serviceId: string,
    bookingDate: string,
    bookingTime: string
  ) => {
    return await prisma.booking.create({
      data: {
        userId,
        barberId,
        serviceId,
        bookingDate: new Date(bookingDate),
        bookingTime,
      },
      include: {
        barber: true,
        service: true,
      },
    })
  }

export const getMyBookingsService =
  async (userId: string) => {
    return await prisma.booking.findMany({
      where: { userId },
      include: {
        barber: true,
        service: true,
      },
      orderBy: { createdAt: "desc" },
    })
  }

export const getBookingsService =
  async () => {
    return await prisma.booking.findMany({
      include: {
        user: true,
        barber: true,
        service: true,
      },
      orderBy: { createdAt: "desc" },
    })
  }

export const getBookingByIdService =
  async (id: string) => {
    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        user: true,
        barber: true,
        service: true,
      },
    })

    if (!booking) {
      throw new Error("Booking not found")
    }

    return booking
  }

export const updateBookingStatusService =
  async (id: string, status: any) => {
    const booking = await prisma.booking.findUnique({
      where: { id },
    })

    if (!booking) {
      throw new Error("Booking not found")
    }

    return await prisma.booking.update({
      where: { id },
      data: { status },
      include: {
        user: true,
        barber: true,
        service: true,
      },
    })
  }

export const deleteBookingService =
  async (id: string) => {
    return await prisma.booking.delete({
      where: { id },
    })
  }

export const sendBookingNotificationService =
  async (
    id: string,
    message: string,
    adminNote: string
  ) => {
    // Fetch booking to verify it exists
    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        user: true,
        barber: true,
        service: true,
      },
    })

    if (!booking) {
      throw new Error("Booking not found")
    }

    // In a real app, you would:
    // 1. Send email via nodemailer/sendgrid
    // 2. Send push notification
    // 3. Store notification in DB
    // For now, we log and return success
    console.log(
      `[NOTIFICATION] To: ${booking.user.email} | Message: ${message} | Note: ${adminNote}`
    )

    return {
      bookingId: id,
      recipientEmail: booking.user.email,
      recipientName: booking.user.name,
      message,
      adminNote,
      sentAt: new Date().toISOString(),
    }
  }