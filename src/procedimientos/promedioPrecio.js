export function calcularPromedio(juegos) {
    try {
        const acumulado = {}

        for (const juego of juegos) {
            if (!acumulado[juego.genero]) {
                acumulado[juego.genero] = { suma: 0, cantidad: 0 }
            }
            acumulado[juego.genero].suma += juego.precio
            acumulado[juego.genero].cantidad += 1
        }

        return Object.entries(acumulado).map(([genero, datos]) => ({
            genero,
            promedio: Math.round(datos.suma / datos.cantidad),
            cantidad: datos.cantidad
        }))
    } catch (error) {
        console.error('Error al calcular promedio por género:', error.message)
        throw error
    }
}
