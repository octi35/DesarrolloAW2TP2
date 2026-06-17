import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import * as usuarioModel from '../models/usuarioModel.js'

export async function iniciarSesion(req, res) {
    try {
        const { usuario, pass } = req.body

        if (!usuario || !pass) {
            return res.status(400).json({
                ok: false,
                status: 400,
                msg: 'Usuario y contraseña son requeridos.',
                data: null
            })
        }

        const usuarioEncontrado = await usuarioModel.buscarPorUsuario(usuario)

        // mismo mensaje para no revelar si el usuario existe
        if (!usuarioEncontrado) {
            return res.status(401).json({
                ok: false,
                status: 401,
                msg: 'Credenciales inválidas.',
                data: null
            })
        }

        const claveValida = await bcrypt.compare(pass, usuarioEncontrado.password_hash)

        if (!claveValida) {
            return res.status(401).json({
                ok: false,
                status: 401,
                msg: 'Credenciales inválidas.',
                data: null
            })
        }

        const token = jwt.sign(
            { id: usuarioEncontrado.id, usuario: usuarioEncontrado.username },
            process.env.JWT_SECRETO,
            { expiresIn: '2h' }
        )

        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 2 * 60 * 60 * 1000
        })

        res.redirect('/items')
    } catch (error) {
        console.error('Error en inicio de sesión:', error.message)
        res.status(500).json({
            ok: false,
            status: 500,
            msg: 'Error interno del servidor.',
            data: null
        })
    }
}

export function cerrarSesion(req, res) {
    res.clearCookie('token')
    res.redirect('/login')
}
