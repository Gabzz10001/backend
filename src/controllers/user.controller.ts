import { Response } from "express"

import { AuthRequest } from "../middleware/authMiddleware"

import { getMeService } from "../services/user.service"

export const getMeController =
  async (
    req: AuthRequest,
    res: Response
  ) => {
    try {
      const user =
        await getMeService(
          req.user!.id
        )

      return res.status(200).json({
        success: true,
        data: user,
      })
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      })
    }
  }