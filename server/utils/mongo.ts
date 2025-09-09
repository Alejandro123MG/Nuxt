// server/utils/mongo.ts
import { MongoClient, Db } from "mongodb"

const uri = process.env.MONGO_URI as string
if (!uri) {
  throw new Error("❌ MONGO_URI no está definido en .env")
}

// Guardamos el cliente en globalThis para evitar múltiples conexiones en modo dev
let client: MongoClient
let clientPromise: Promise<MongoClient>

declare global {
  // Necesario para TS: extendemos globalThis con nuestro cliente
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined
}

if (!global._mongoClientPromise) {
  client = new MongoClient(uri)
  global._mongoClientPromise = client.connect()
}

clientPromise = global._mongoClientPromise

export async function getDb(): Promise<Db> {
  const mongoClient = await clientPromise
  return mongoClient.db(process.env.MONGO_DB)
}
