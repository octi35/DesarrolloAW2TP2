import pool from '../bd/conexion.js'

export async function buscarPorUsuario(username) {
    try {
        const resultado = await pool.query(
            'SELECT * FROM usuarios WHERE username = $1',
            [username]
        )
        return resultado.rows[0] ?? null
    } catch (error) {
        console.error('Error al consultar usuario:', error.message)
        throw error
    }
}
