import express from 'express'
import cookieParser from 'cookie-parser'

import logger from './src/middlewares/logger.js'
import { verificarToken } from './src/middlewares/verificarToken.js'

import authRouter from './src/routes/authRouter.js'
import vistasRouter from './src/routes/vistasRouter.js'
import apiRouter from './src/routes/apiRouter.js'
import { calcularPromedioPorGenero } from './src/controllers/procedimientoController.js'

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(logger)

app.use('/', authRouter)
app.use('/', vistasRouter)
app.use('/api', apiRouter)

app.get('/calcularPromedioPorGenero', verificarToken, calcularPromedioPorGenero)

app.use((req, res) => {
    res.status(404).json({
        ok: false,
        status: 404,
        msg: 'Ruta no encontrada.',
        data: null
    })
})

export default app
