-- Esquema de la base de datos 'admin' para la capa de seguridad de la aplicación.
-- Ejecutar conectado a la base de datos 'admin' (psql -U root -d admin).

-- Tabla de usuarios habilitados para iniciar sesión.
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    username VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    session_id VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Usuario de prueba — usuario: admin | contraseña: admin123
-- La contraseña se almacena hasheada con bcrypt; se verifica con bcrypt.compare.
INSERT INTO usuarios (username, password_hash) VALUES
('admin', '$2b$10$r6NcQ71RvpQe089j2OKT6.nBbvGKISMwqaaE4qQlZZ9md3FO5hTA.');
