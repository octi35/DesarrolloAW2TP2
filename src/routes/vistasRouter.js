import { Router } from 'express'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import jwt from 'jsonwebtoken'
import { verificarSesion } from '../middlewares/verificarToken.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PUBLICO = join(__dirname, '../public')

const vistasRouter = Router()

vistasRouter.get('/', (req, res) => res.redirect('/login'))

vistasRouter.get('/login', (req, res) => {
    const token = req.cookies?.token
    if (token) {
        try {
            jwt.verify(token, process.env.JWT_SECRETO)
            return res.redirect('/items')
        } catch {
            // token inválido, mostramos el login
        }
    }
    res.sendFile(join(PUBLICO, 'login.html'), (err) => {
        if (err) {
            console.error('Error al enviar login.html:', err.message)
            res.status(500).send('Error al cargar la página.')
        }
    })
})

vistasRouter.get('/items', verificarSesion, (req, res) => {
    res.sendFile(join(PUBLICO, 'items.html'), (err) => {
        if (err) {
            console.error('Error al enviar items.html:', err.message)
            res.status(500).send('Error al cargar la página.')
        }
    })
})

vistasRouter.get('/item', verificarSesion, (req, res) => {
    res.sendFile(join(PUBLICO, 'item.html'), (err) => {
        if (err) {
            console.error('Error al enviar item.html:', err.message)
            res.status(500).send('Error al cargar la página.')
        }
    })
})

vistasRouter.get('/procedimiento', verificarSesion, (req, res) => {
    res.sendFile(join(PUBLICO, 'procedimiento.html'), (err) => {
        if (err) {
            console.error('Error al enviar procedimiento.html:', err.message)
            res.status(500).send('Error al cargar la página.')
        }
    })
})

export default vistasRouter
