import { Router } from "express"

import {
  loginController,
  registerController,
} from "../controllers/auth.controller"

import { getMeController }
from "../controllers/user.controller"

import { authMiddleware }
from "../middleware/authMiddleware"

const router = Router()

router.post(
  "/register",
  registerController
)

router.post(
  "/login",
  loginController
)

router.get(
  "/me",
  authMiddleware,
  getMeController
)

export default router