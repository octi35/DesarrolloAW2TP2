-- Script de inicialización que ejecuta el contenedor de PostgreSQL al arrancar.
-- Docker ya crea la base 'admin' (POSTGRES_DB=admin), por lo que aquí solo
-- definimos la tabla e insertamos el usuario de prueba.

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
