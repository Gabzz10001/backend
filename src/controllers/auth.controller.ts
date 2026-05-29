import { Request, Response } from "express"

import {
  loginService,
  registerService,
} from "../services/auth.service"

import {
  loginSchema,
  registerSchema,
} from "../validations/auth.validation"

export const registerController = async (
  req: Request,
  res: Response
) => {
  try {
    const validatedData =
      registerSchema.parse(req.body)

    const result =
      await registerService(
        validatedData.name,
        validatedData.email,
        validatedData.password
      )

    return res.status(201).json({
      success: true,
      message:
        "Register successful",
      data: result,
    })
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

export const loginController = async (
  req: Request,
  res: Response
) => {
  try {
    const validatedData =
      loginSchema.parse(req.body)

    const result =
      await loginService(
        validatedData.email,
        validatedData.password
      )

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    })
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}