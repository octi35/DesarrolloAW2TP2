import * as juegosModel from '../models/juegosModel.js'
import { calcularPromedio } from '../procedimientos/promedioPrecio.js'

export function calcularPromedioPorGenero(req, res) {
    try {
        const juegos = juegosModel.obtenerTodos()

        if (juegos.length === 0) {
            return res.status(404).json({
                ok: false,
                status: 404,
                msg: 'No hay juegos disponibles para procesar.',
                data: null
            })
        }

        const resultado = calcularPromedio(juegos)

        res.status(200).json({
            ok: true,
            status: 200,
            msg: 'Promedio de precios por género calculado correctamente.',
            data: resultado
        })
    } catch (error) {
        console.error('Error en el procedimiento:', error.message)
        res.status(500).json({
            ok: false,
            status: 500,
            msg: 'Error interno del servidor.',
            data: null
        })
    }
}
