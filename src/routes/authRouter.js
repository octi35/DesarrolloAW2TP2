import { Router } from 'express'
import * as authController from '../controllers/authController.js'

const authRouter = Router()

authRouter.post('/autenticacion', authController.iniciarSesion)
authRouter.get('/cerrar-sesion', authController.cerrarSesion)

export default authRouter
