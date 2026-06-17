import * as juegosModel from '../models/juegosModel.js'

export function obtenerTodos(req, res) {
    try {
        const juegos = juegosModel.obtenerTodos()

        if (juegos.length === 0) {
            return res.status(404).json({
                ok: false,
                status: 404,
                msg: 'No se encontraron juegos.',
                data: null
            })
        }

        res.status(200).json({
            ok: true,
            status: 200,
            msg: 'Juegos obtenidos correctamente.',
            data: juegos
        })
    } catch (error) {
        console.error('Error al obtener juegos:', error.message)
        res.status(500).json({
            ok: false,
            status: 500,
            msg: 'Error interno del servidor.',
            data: null
        })
    }
}

export function obtenerPorId(req, res) {
    try {
        const id = parseInt(req.params.id)

        if (isNaN(id)) {
            return res.status(400).json({
                ok: false,
                status: 400,
                msg: 'El id debe ser un número válido.',
                data: null
            })
        }

        const juego = juegosModel.obtenerPorId(id)

        if (!juego) {
            return res.status(404).json({
                ok: false,
                status: 404,
                msg: `No se encontró el juego con id ${id}.`,
                data: null
            })
        }

        res.status(200).json({
            ok: true,
            status: 200,
            msg: 'Juego obtenido correctamente.',
            data: juego
        })
    } catch (error) {
        console.error('Error al obtener juego por id:', error.message)
        res.status(500).json({
            ok: false,
            status: 500,
            msg: 'Error interno del servidor.',
            data: null
        })
    }
}
