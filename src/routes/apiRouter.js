import { Router } from 'express'
import * as juegosController from '../controllers/juegosController.js'
import { verificarToken } from '../middlewares/verificarToken.js'

const apiRouter = Router()

apiRouter.use(verificarToken)

apiRouter.get('/juegos', juegosController.obtenerTodos)
apiRouter.get('/juegos/:id', juegosController.obtenerPorId)

export default apiRouter
