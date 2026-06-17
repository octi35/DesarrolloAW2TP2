import 'dotenv/config'
import app from './app.js'

const PUERTO = process.env.PUERTO || 3000

app.listen(PUERTO, () => {
    console.log(`Servidor en http://localhost:${PUERTO}`)
}).on('error', (err) => {
    console.error('No se pudo iniciar el servidor:', err.message)
    process.exit(1)
})
