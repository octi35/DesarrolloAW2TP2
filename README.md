# Parcial 2 AW2 - Fakiani Octavio

Catálogo de videojuegos con login. API REST + vistas HTML, protegido con JWT y
contraseñas hasheadas con bcrypt. Los usuarios se guardan en PostgreSQL; el
catálogo de juegos se sirve desde un JSON.

## Arranque rápido

Requiere Node.js y Docker.

```bash
# 1. Clonar y entrar a la carpeta
git clone https://github.com/octi35/DesarrolloAW2TP2.git
cd DesarrolloAW2TP2

# 2. Crear el .env a partir del ejemplo
cp .env.example .env

# 3. Levantar la base de datos (PostgreSQL con la tabla ya inicializada)
docker compose up -d

# 4. Instalar dependencias y arrancar
npm install
npm run dev
```

Entrar a `http://localhost:3000` con usuario **admin** y contraseña **admin123**.

## Notas

- El puerto del host para la base se toma de `BD_PUERTO` en el `.env`. Si el
  `5432` ya está ocupado (por ejemplo, por otro PostgreSQL), cambiá `BD_PUERTO`
  a un puerto libre (ej. `5440`) y `docker compose up -d` lo mapeará solo.
- Para generar el hash de una contraseña nueva: `npm run generar-hash <clave>`.
- Alternativa sin compose: ver la guía manual en [docker/README.md](docker/README.md).
