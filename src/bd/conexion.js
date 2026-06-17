import { Pool } from 'pg'

const pool = new Pool({
    host: process.env.BD_HOST,
    user: process.env.BD_USUARIO,
    password: process.env.BD_CLAVE,
    port: parseInt(process.env.BD_PUERTO),
    database: process.env.BD_NOMBRE
})

pool.on('error', (err) => {
    console.error('Error inesperado en el pool de conexiones:', err.message)
})

export default pool
