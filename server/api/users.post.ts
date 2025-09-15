// server/api/users.post.ts
import { defineEventHandler, readBody, createError, H3Event } from "h3"
import { getDb } from "../utils/mongo"
import bcrypt from "bcrypt"

export default defineEventHandler(async (event: H3Event) => {
  try {
    const body = await readBody<{ nombre: string; email: string; contraseña: string }>(event)
    console.log("📩 Body recibido en POST /api/users:", body)

    if (!body?.nombre || !body?.email || !body?.contraseña) {
      throw createError({
        statusCode: 400,
        statusMessage: "Nombre, email y contraseña son requeridos"
      })
    }

    const db = await getDb()

    const existingUser = await db.collection("users").findOne({ email: body.email })
    if (existingUser) {
      throw createError({
        statusCode: 409,
        statusMessage: "El email ya está registrado"
      })
    }

    const saltRounds = 12
    const hashedPassword = await bcrypt.hash(body.contraseña, saltRounds)

    const userData = {
      nombre: body.nombre,
      email: body.email,
      contraseña: hashedPassword,
      fechaCreacion: new Date()
    }

    const result = await db.collection("users").insertOne(userData)

    return {
      success: true,
      insertedId: result.insertedId,
      user: {
        nombre: userData.nombre,
        email: userData.email,
        fechaCreacion: userData.fechaCreacion
      }
    }
  } catch (error: any) {
    console.error("❌ Error en /api/users POST:", error)
    if (error.statusCode) throw error

    throw createError({
      statusCode: 500,
      statusMessage: "Error al crear usuario"
    })
  }
})
