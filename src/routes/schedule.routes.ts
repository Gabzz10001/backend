import { Router } from "express"

import {
  createScheduleController,
  deleteScheduleController,
  getSchedulesController,
  updateScheduleController,
} from "../controllers/schedule.controller"

import {
  authMiddleware,
} from "../middleware/authMiddleware"

import {
  adminMiddleware,
} from "../middleware/adminMiddleware"

const router = Router()

router.get(
  "/",
  getSchedulesController
)

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createScheduleController
)

router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateScheduleController
)

router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteScheduleController
)

export default router