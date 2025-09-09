// server/api/users.ts
import { getDb } from "../utils/mongo"

export default defineEventHandler(async () => {
  const db = await getDb()
  const users = await db.collection("users").find().toArray()
  return users
})
