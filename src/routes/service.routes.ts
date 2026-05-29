import { Router } from "express"

import {
  createServiceController,
  deleteServiceController,
  getServiceByIdController,
  getServicesController,
  updateServiceController,
} from "../controllers/service.controller"

import {
  authMiddleware,
} from "../middleware/authMiddleware"

import {
  adminMiddleware,
} from "../middleware/adminMiddleware"

const router = Router()

router.get(
  "/",
  getServicesController
)

router.get(
  "/:id",
  getServiceByIdController
)

router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createServiceController
)

router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updateServiceController
)

router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deleteServiceController
)

export default router