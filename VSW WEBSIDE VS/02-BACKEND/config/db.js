import mysql from 'mysql2/promise'

const useSsl = process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'vsw_solutions',
  ...(useSsl ? { ssl: useSsl } : {}),
  waitForConnections: true,
  connectionLimit: Number(process.env.DB_POOL_SIZE) || 10,
  queueLimit: 0,
  timezone: 'Z',
})

export const query = (sql, params = []) => pool.execute(sql, params)
export const getConnection = () => pool.getConnection()
export const closePool = () => pool.end()
export default pool
