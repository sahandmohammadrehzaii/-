import mysql from "mysql2/promise"
import { initializeDatabase } from "@/lib/db-init"

const DB_HOST = process.env.DB_HOST || "127.0.0.1"
const DB_PORT = Number(process.env.DB_PORT || 3306)
const DB_USER = process.env.DB_USER || "root"
const DB_PASSWORD = process.env.DB_PASSWORD || ""
const DB_NAME = process.env.DB_NAME || "learning_app"

declare global {
  // eslint-disable-next-line no-var
  var mysqlPool: mysql.Pool | undefined
}

function createPool() {
  return mysql.createPool({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  })
}

export async function getDb() {
  await initializeDatabase()

  if (!global.mysqlPool) {
    global.mysqlPool = createPool()
  }

  return global.mysqlPool
}
