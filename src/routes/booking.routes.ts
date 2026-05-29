import { Router } from "express"
import {
  createBookingController,
  deleteBookingController,
  getBookingsController,
  getBookingByIdController,
  getMyBookingsController,
  updateBookingStatusController,
  sendBookingNotificationController,
} from "../controllers/booking.controller"
import { authMiddleware } from "../middleware/authMiddleware"
import { adminMiddleware } from "../middleware/adminMiddleware"

const router = Router()

// User: create booking
router.post(
  "/",
  authMiddleware,
  createBookingController
)

// User: get own bookings
router.get(
  "/my-bookings",
  authMiddleware,
  getMyBookingsController
)

// Admin: get all bookings
router.get(
  "/",
  authMiddleware,
  adminMiddleware,
  getBookingsController
)

// Admin: get booking by id
router.get(
  "/:id",
  authMiddleware,
  adminMiddleware,
  getBookingByIdController
)

// Admin: update booking status
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateBookingStatusController
)

// Admin: send notification to user about booking
router.post(
  "/:id/notify",
  authMiddleware,
  adminMiddleware,
  sendBookingNotificationController
)

// Admin or user: delete booking
router.delete(
  "/:id",
  authMiddleware,
  deleteBookingController
)

export default router