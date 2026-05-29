import { Request, Response } from "express"

import {
  createBarberService,
  deleteBarberService,
  getBarberByIdService,
  getBarbersService,
  updateBarberService,
} from "../services/barber.service"

import {
  barberSchema,
} from "../validations/barber.validation"

export const getBarbersController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const barbers =
        await getBarbersService()

      return res.status(200).json({
        success: true,
        data: barbers,
      })
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      })
    }
  }

export const getBarberByIdController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const barber =
        await getBarberByIdService(
          req.params.id as string
        )

      return res.status(200).json({
        success: true,
        data: barber,
      })
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      })
    }
  }

export const createBarberController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const validated =
        barberSchema.parse(req.body)

      const barber =
        await createBarberService(
          validated.name,
          validated.image || "",
          validated.experience
        )

      return res.status(201).json({
        success: true,
        message:
          "Barber created successfully",
        data: barber,
      })
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }

export const updateBarberController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const barber =
        await updateBarberService(
          req.params.id as string,
          req.body
        )

      return res.status(200).json({
        success: true,
        message:
          "Barber updated successfully",
        data: barber,
      })
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }

export const deleteBarberController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      await deleteBarberService(
        req.params.id as string
      )

      return res.status(200).json({
        success: true,
        message:
          "Barber deleted successfully",
      })
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }