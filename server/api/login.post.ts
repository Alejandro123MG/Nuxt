// server/api/login.post.ts
import { H3Event, readBody, createError, defineEventHandler } from "h3"
import { getDb } from "../utils/mongo"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET no está definido en el entorno")
}

const JWT_SECRET = process.env.JWT_SECRET

export default defineEventHandler(async (event: H3Event) => {
  try {
    const body = await readBody<{ email: string; contraseña: string }>(event)
    const { email, contraseña } = body

    if (!email || !contraseña) {
      throw createError({
        statusCode: 400,
        statusMessage: "Email y contraseña son requeridos"
      })
    }

    const db = await getDb()
    const user = await db.collection("users").findOne({ email })

    if (!user) {
      throw createError({
        statusCode: 401,
        statusMessage: "Usuario no encontrado"
      })
    }

    const match = await bcrypt.compare(contraseña, user.contraseña)
    if (!match) {
      throw createError({
        statusCode: 401,
        statusMessage: "Contraseña incorrecta"
      })
    }

    // Crear JWT
    const token = jwt.sign(
      { id: user._id.toString(), nombre: user.nombre, email: user.email },
      JWT_SECRET,
      { expiresIn: "1h" }
    )

    return {
      success: true,
      token,
      user: {
        nombre: user.nombre,
        email: user.email
      }
    }
  } catch (error: any) {
    console.error("❌ Error login POST:", error)
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || "Error en login"
    })
  }
})
