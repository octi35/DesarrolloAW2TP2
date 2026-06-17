# Base de datos con Docker

Levanta un PostgreSQL ya inicializado con la base `admin`, la tabla `usuarios`
y el usuario de prueba (`admin` / `admin123`).

```bash
# 1. Construir la imagen (desde esta carpeta)
docker build -t imagen_admin .

# 2. Instanciar el contenedor
docker run --name contenedor_admin \
  -e POSTGRES_USER=root \
  -e POSTGRES_PASSWORD=pass \
  -e POSTGRES_DB=admin \
  -p 5432:5432 -d imagen_admin
```

Estos valores (`root` / `pass` / `admin`) son los que espera el `.env` por defecto.

## Verificar la creación

```bash
docker exec -it contenedor_admin psql -U root -d admin -c "SELECT id, username FROM usuarios;"
```

Debe listar el usuario `admin`.
