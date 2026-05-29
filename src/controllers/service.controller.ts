import {
  Request,
  Response,
} from "express"

import {
  createServiceService,
  deleteServiceService,
  getServiceByIdService,
  getServicesService,
  updateServiceService,
} from "../services/service.service"

import {
  serviceSchema,
} from "../validations/service.validation"
import { string } from "zod"

export const getServicesController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const services =
        await getServicesService()

      return res.status(200).json({
        success: true,
        data: services,
      })
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      })
    }
  }

export const getServiceByIdController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const service =
        await getServiceByIdService(
          req.params.id as string
        )

      return res.status(200).json({
        success: true,
        data: service,
      })
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      })
    }
  }

export const createServiceController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const validated =
        serviceSchema.parse(req.body)

      const service =
        await createServiceService(
          validated.name,
          validated.price,
          validated.duration
        )

      return res.status(201).json({
        success: true,
        message:
          "Service created successfully",
        data: service,
      })
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }

export const updateServiceController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const service =
        await updateServiceService(
          req.params.id as string,
          req.body
        )

      return res.status(200).json({
        success: true,
        message:
          "Service updated successfully",
        data: service,
      })
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }

export const deleteServiceController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      await deleteServiceService(
        req.params.id as string
      )

      return res.status(200).json({
        success: true,
        message:
          "Service deleted successfully",
      })
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }