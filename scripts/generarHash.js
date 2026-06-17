// Utilidad de línea de comandos para generar el hash bcrypt de una contraseña.
// Uso: node scripts/generarHash.js <contraseña>   (por defecto: admin123)
// El hash resultante es el que se guarda en la columna password_hash de la BD.
import bcrypt from 'bcrypt'

const VUELTAS = 10
const clave = process.argv[2] ?? 'admin123'

const hash = await bcrypt.hash(clave, VUELTAS)
console.log(hash)
