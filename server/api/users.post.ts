// server/api/users.post.ts
import { getDb } from "../utils/mongo"

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const db = await getDb()
    const result = await db.collection("users").insertOne(body)
    return { success: true, insertedId: result.insertedId }
  } catch (error) {
    console.error("Error en /api/users POST:", error)
    throw createError({ statusCode: 500, statusMessage: "Error al insertar usuario" })
  }
})
