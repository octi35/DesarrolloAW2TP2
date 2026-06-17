import jwt from 'jsonwebtoken'

export function verificarToken(req, res, next) {
    const token = req.cookies?.token

    if (!token) {
        return res.status(401).json({
            ok: false,
            status: 401,
            msg: 'Acceso denegado. Se requiere autenticación.',
            data: null
        })
    }

    try {
        req.usuario = jwt.verify(token, process.env.JWT_SECRETO)
        next()
    } catch {
        res.status(401).json({
            ok: false,
            status: 401,
            msg: 'Token inválido o expirado.',
            data: null
        })
    }
}

export function verificarSesion(req, res, next) {
    const token = req.cookies?.token

    if (!token) return res.redirect('/login')

    try {
        req.usuario = jwt.verify(token, process.env.JWT_SECRETO)
        next()
    } catch {
        res.redirect('/login')
    }
}
