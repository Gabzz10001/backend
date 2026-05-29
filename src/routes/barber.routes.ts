import { Router } from "express"

import {
  createBarberController,
  deleteBarberController,
  getBarberByIdController,
  getBarbersController,
  updateBarberController,
} from "../controllers/barber.controller"

import {
  authMiddleware,
} from "../middleware/authMiddleware"

import {
  adminMiddleware,
} from "../middleware/adminMiddleware"

const router = Router()

router.get(
  "/",
  getBarbersController
)

router.get(
  "/:id",
  getBarberByIdController
)

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createBarberController
)

router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateBarberController
)

router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteBarberController
)

export default router