import { Request, Response }
from "express"

import {
  createScheduleService,
  deleteScheduleService,
  getSchedulesService,
  updateScheduleService,
} from "../services/schedule.service"

import {
  scheduleSchema,
} from "../validations/schedule.validation"

export const getSchedulesController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const schedules =
        await getSchedulesService()

      return res.status(200).json({
        success: true,
        data: schedules,
      })
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      })
    }
  }

export const createScheduleController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const validated =
        scheduleSchema.parse(req.body)

      const schedule =
        await createScheduleService(
          validated.barberId,
          validated.date,
          validated.startTime,
          validated.endTime
        )

      return res.status(201).json({
        success: true,
        message:
          "Schedule created successfully",
        data: schedule,
      })
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }

export const updateScheduleController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const schedule =
        await updateScheduleService(
          req.params.id as string,
          req.body
        )

      return res.status(200).json({
        success: true,
        message:
          "Schedule updated successfully",
        data: schedule,
      })
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }

export const deleteScheduleController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      await deleteScheduleService(
        req.params.id as string
      )

      return res.status(200).json({
        success: true,
        message:
          "Schedule deleted successfully",
      })
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
  }