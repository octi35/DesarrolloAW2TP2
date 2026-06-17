import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

let juegos = []
try {
    juegos = require('../datos/juegos.json')
} catch (error) {
    console.error('Error al cargar juegos.json:', error.message)
}

export function obtenerTodos() {
    return juegos
}

export function obtenerPorId(id) {
    return juegos.find(j => j.id === id) ?? null
}
