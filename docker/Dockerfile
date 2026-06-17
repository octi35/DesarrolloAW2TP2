# Imagen de PostgreSQL que inicializa la base 'admin' con la tabla de usuarios.
# Todo archivo .sql copiado a /docker-entrypoint-initdb.d/ se ejecuta una sola
# vez, cuando el contenedor crea el volumen de datos por primera vez.
FROM postgres:latest

COPY admin.sql /docker-entrypoint-initdb.d/

EXPOSE 5432
