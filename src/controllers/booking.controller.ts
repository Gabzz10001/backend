import { Response } from "express"
import { AuthRequest } from "../middleware/authMiddleware"
import { bookingSchema } from "../validations/booking.validation"
import {
  createBookingService,
  deleteBookingService,
  getBookingsService,
  getBookingByIdService,
  getMyBookingsService,
  updateBookingStatusService,
  sendBookingNotificationService,
} from "../services/booking.service"

export const createBookingController =
  async (req: AuthRequest, res: Response) => {
    try {
      const validated = bookingSchema.parse(req.body)

      const booking = await createBookingService(
        req.user!.id,
        validated.barberId,
        validated.serviceId,
        validated.bookingDate,
        validated.bookingTime
      )

      return res.status(201).json({
        success: true,
        message: "Booking created successfully",
        data: booking,
      })
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }

export const getMyBookingsController =
  async (req: AuthRequest, res: Response) => {
    try {
      const bookings = await getMyBookingsService(req.user!.id)

      return res.status(200).json({
        success: true,
        data: bookings,
      })
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      })
    }
  }

export const getBookingsController =
  async (req: AuthRequest, res: Response) => {
    try {
      const bookings = await getBookingsService()

      return res.status(200).json({
        success: true,
        data: bookings,
      })
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      })
    }
  }

export const getBookingByIdController =
  async (req: AuthRequest, res: Response) => {
    try {
      const booking = await getBookingByIdService(req.params.id as string)

      return res.status(200).json({
        success: true,
        data: booking,
      })
    } catch (error: any) {
      return res.status(404).json({
        success: false,
        message: error.message,
      })
    }
  }

export const updateBookingStatusController =
  async (req: AuthRequest, res: Response) => {
    try {
      const booking = await updateBookingStatusService(
        req.params.id as string,
        req.body.status
      )

      return res.status(200).json({
        success: true,
        message: "Booking updated successfully",
        data: booking,
      })
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }

export const deleteBookingController =
  async (req: AuthRequest, res: Response) => {
    try {
      await deleteBookingService(req.params.id as string)

      return res.status(200).json({
        success: true,
        message: "Booking deleted successfully",
      })
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }

export const sendBookingNotificationController =
  async (req: AuthRequest, res: Response) => {
    try {
      const { message, adminNote } = req.body

      if (!message) {
        return res.status(400).json({
          success: false,
          message: "Message is required",
        })
      }

      const result = await sendBookingNotificationService(
        req.params.id as string,
        message,
        adminNote || ""
      )

      return res.status(200).json({
        success: true,
        message: "Notification sent successfully",
        data: result,
      })
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }