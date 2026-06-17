// middleware propio: registra en consola el método y la URL de cada request entrante
const logger = (req, res, next) => {
    const ahora = new Date().toLocaleString('es-AR')
    console.log(`[${ahora}] ${req.method} ${req.url}`)
    next()
}

export default logger
