import express from "express"
import cors from "cors"
import dotenv from "dotenv"

import authRoutes from "./routes/auth.routes"
import barberRoutes from "./routes/barber.routes"
import scheduleRoutes from "./routes/schedule.routes"
import bookingRoutes from "./routes/booking.routes"
import serviceRoutes from "./routes/service.routes"

dotenv.config()

const app = express()

// ✅ FIX: CORS dengan credentials dan origin yang benar
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
)

app.use(express.json())

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API Running",
  })
})

app.use(
  "/api/v1/auth",
  authRoutes
)

app.use(
  "/api/v1/barbers",
  barberRoutes
)

app.use(
  "/api/v1/services",
  serviceRoutes
)

app.use(
  "/api/v1/bookings",
  bookingRoutes
)

app.use(
  "/api/v1/schedules",
  scheduleRoutes
)

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  )
})