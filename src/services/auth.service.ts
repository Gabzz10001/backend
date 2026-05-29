import bcrypt from "bcryptjs"
import { prisma } from "../lib/prisma"
import { generateToken } from "../utils/jwt"

export const registerService = async (
  name: string,
  email: string,
  password: string
) => {
  const existingUser =
    await prisma.user.findUnique({
      where: {
        email,
      },
    })

  if (existingUser) {
    throw new Error("Email already exists")
  }

  const hashedPassword =
    await bcrypt.hash(password, 10)

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  })

  const token = generateToken(
    user.id,
    user.role
  )

  return {
    token,
    user,
  }
}

export const loginService = async (
  email: string,
  password: string
) => {
  const user =
    await prisma.user.findUnique({
      where: {
        email,
      },
    })

  if (!user) {
    throw new Error("Invalid credentials")
  }

  const isMatch =
    await bcrypt.compare(
      password,
      user.password
    )

  if (!isMatch) {
    throw new Error("Invalid credentials")
  }

  const token = generateToken(
    user.id,
    user.role
  )

  return {
    token,
    user,
  }
}