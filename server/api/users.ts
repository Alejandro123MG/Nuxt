// server/api/users.ts
import { defineEventHandler, createError, H3Event } from "h3"
import { getDb } from "../utils/mongo"

export default defineEventHandler(async () => {
  try {
    const db = await getDb()

    const users = await db.collection("users")
      .find({}, { projection: { contraseña: 0 } }) // ✅ compatible con Nuxt 3 (driver v4 o v5)
      .toArray()

    console.log("📤 Usuarios obtenidos:", users.length)

    return users
  } catch (error) {
    console.error("❌ Error en /api/users GET:", error)
    throw createError({
      statusCode: 500,
      statusMessage: "Error al obtener usuarios"
    })
  }
})
