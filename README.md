# Backend prueba_tec_NG

### Estructura de Carpetas
- `src/`: Código fuente principal.
  - `config/`: Configuración de la base de datos y otros parámetros.
  - `controllers/`: Lógica de negocio y controladores de rutas.
  - `middlewares/`: Middlewares personalizados para Express.
  - `models/`: Definición de modelos de datos (Sequelize).
  - `router.ts`: Definición de rutas principales.
  - `server.ts`: Punto de entrada del servidor Express.

---

## Guía de Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/AntonioZamoraZL/prueba_tec_NG.git
   cd prueba_tec_NG
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Configura las variables de entorno (ver siguiente sección).
4. Inicia el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```

---

## Configuración del Environment

Crea un archivo `.env` en la raíz de `prueba_tec_NG/` con el siguiente contenido de ejemplo:

```
DB_NAME=db_ptnextgen
DB_USER=postgres
DB_PASSWORD=12345
DB_HOST=localhost
DB_PORT=5432
DB_DIALECT=postgres
JWT_SECRET=JWT_SECRET
PORT=3000
```

## Migracion y seeder

Utiliza 

   ```bash
   npx sequelize init
   ```
   ```bash
   npm run migrate
   ```
   ```bash
   npm run seed
   ```

---

## Entrega y Control de Versiones

- **Rama principal:** `main` (versión estable)
- **Ramas de desarrollo:** `feature/dev`

---

## Ejemplos de Uso de la API

Ejemplo de petición para obtener usuarios (Solo ADMINISTRADOR):
```http
GET /api/users
```
Respuesta:
```json
[
  {
    "id": 1,
    "nombre": "Juan",
    "email": "juan@ejemplo.com"
  }
]
```

---

## Comandos de Desarrollo Frecuentes
- `npm run dev` — Inicia el servidor en modo desarrollo

---
npm install --save-dev sequelize-cli
## Notas adicionales
- Asegúrate de tener Node.js, npm y una base de datos SQL (PostgreSQL) instalados.
- Los modelos y controladores se encuentran en `src/models/` y `src/controllers/` respectivamente.
- Para agregar nuevas rutas, edita `src/router.ts`.
