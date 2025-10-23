#  Proyecto de Microservicios con Docker Compose
## Sistema de Gestión Estudiantil

**Autor:** Carlos Rafael Ramos Molina  
**Materia:** Sistemas Operativos  
**Actividad:** C2 - A5 - Docker Compose

---

##  Descripción del Proyecto

Este proyecto implementa una arquitectura de microservicios usando Docker Compose, que integra:
- **Frontend:** Aplicación web en React con Vite
- **Backend:** API REST en Node.js con Express
- **Base de datos:** MySQL 8.0 con persistencia de datos

---

## 🏗️ Arquitectura del Sistema
```
┌─────────────────┐
│   FRONTEND      │
│  (React/Vite)   │
│   Puerto 3000   │
└────────┬────────┘
         │ HTTP
         ↓
┌─────────────────┐
│    BACKEND      │
│  (Node.js API)  │
│   Puerto 5000   │
└────────┬────────┘
         │ MySQL Protocol
         ↓
┌─────────────────┐
│     MYSQL       │
│  (Base de Datos)│
│   Puerto 3306   │
└─────────────────┘
```

**Red interna:** `red-carlos-ramos-network` (bridge)

---

##  Estructura del Proyecto
```
C2 - A5 - DOCKER COMPOSE/
├── client/                    # Frontend (React)
│   ├── src/
│   │   ├── App.jsx           # Componente principal
│   │   ├── App.css           # Estilos
│   │   └── main.jsx          # Punto de entrada
│   ├── Dockerfile            # Imagen del frontend
│   ├── package.json
│   └── vite.config.js
├── server/                    # Backend (API)
│   ├── src/
│   │   ├── server.js         # Servidor Express
│   │   └── .env              # Variables de entorno
│   ├── Dockerfile            # Imagen del backend
│   └── package.json
├── database/
│   └── init.sql              # Script de inicialización de BD
├── docker-compose.yml        # Orquestación de servicios
└── README.md                 # Este archivo
```

---

##  Cómo Levantar el Entorno

### Requisitos Previos

- Docker Desktop instalado y corriendo
- Git (opcional, para clonar el repositorio)
- Puertos 3000, 5000 y 3306 disponibles

### Pasos de Instalación

1. **Clonar el repositorio** (o descargar el código):
```bash
   git clone <URL_DEL_REPOSITORIO>
   cd "C2 - A5 - Docker compose"
```

2. **Construir las imágenes:**
```bash
   docker compose build
```

3. **Levantar los servicios:**
```bash
   docker compose up -d
```

4. **Verificar que todo esté corriendo:**
```bash
   docker compose ps
```

   Deberías ver:
```
   NAME                     STATUS
   mysql-carlos-ramos       Up (healthy)
   backend-carlos-ramos     Up
   frontend-carlos-ramos    Up
```

5. **Acceder a la aplicación:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Endpoint personalizado: http://localhost:5000/ramos

---

##  Servicios y Puertos

| Servicio | Contenedor | Puerto Host | Puerto Contenedor | Imagen |
|----------|-----------|-------------|-------------------|---------|
| Frontend | `frontend-carlos-ramos` | 3000 | 3000 | Custom (Node:18-alpine) |
| Backend | `backend-carlos-ramos` | 5000 | 5000 | Custom (Node:18-alpine) |
| MySQL | `mysql-carlos-ramos` | 3306 | 3306 | mysql:8.0 |

---

##  Comunicación entre Servicios

Los contenedores se comunican a través de la red interna `red-carlos-ramos-network`:

1. **Frontend → Backend:** 
   - El cliente hace peticiones HTTP a `http://localhost:5000` desde el navegador
   - Axios maneja las peticiones GET, POST, DELETE

2. **Backend → MySQL:**
   - El backend se conecta usando el nombre del servicio: `mysql-carlos`
   - Credenciales configuradas en variables de entorno
   - Pool de conexiones con `mysql2/promise`

3. **Persistencia:**
   - Volumen nombrado: `mysql-data-carlos-ramos`
   - Los datos sobreviven al reinicio/eliminación de contenedores

---

##  Endpoints de la API

### Endpoint Personalizado (Apellido)
```http
GET /ramos
```
**Respuesta:**
```json
{
  "fullName": "Carlos Rafael Ramos Molina",
  "message": "Endpoint personalizado con apellido Ramos",
  "timestamp": "2025-10-22T..."
}
```

### CRUD de Estudiantes

#### Obtener todos los estudiantes
```http
GET /students
```

#### Obtener un estudiante por ID
```http
GET /students/:id
```

#### Crear nuevo estudiante
```http
POST /students
Content-Type: application/json

{
  "name": "Nombre del estudiante",
  "age": 20
}
```

#### Actualizar estudiante
```http
PUT /students/:id
Content-Type: application/json

{
  "name": "Nombre actualizado",
  "age": 21
}
```

#### Eliminar estudiante
```http
DELETE /students/:id
```

#### Health Check
```http
GET /health
```

---

##  Base de Datos

**Nombre:** `db_carlos_ramos`  
**Usuario:** `carlos`  
**Contraseña:** `carlos123`

### Tabla: students

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | INT (PK, AI) | Identificador único |
| `name` | VARCHAR(255) | Nombre del estudiante |
| `age` | INT | Edad del estudiante |
| `created_at` | TIMESTAMP | Fecha de creación |
| `updated_at` | TIMESTAMP | Fecha de actualización |

---

## Comandos Útiles

### Ver logs de todos los servicios
```bash
docker compose logs -f
```

### Ver logs de un servicio específico
```bash
docker compose logs -f backend-carlos
```

### Detener los servicios (sin eliminar volúmenes)
```bash
docker compose down
```

### Detener y eliminar TODO (incluyendo volúmenes)
```bash
docker compose down -v
```

### Reiniciar un servicio específico
```bash
docker compose restart backend-carlos
```

### Ver el estado de los contenedores
```bash
docker compose ps
```

### Acceder a la terminal de un contenedor
```bash
docker exec -it mysql-carlos-ramos bash
```

---

##  Pruebas de Persistencia

1. Agregar varios estudiantes desde el frontend
2. Ejecutar: `docker compose down`
3. Ejecutar: `docker compose up -d`
4. Verificar que los datos sigan en http://localhost:3000

**Resultado esperado:** Los estudiantes agregados permanecen después del reinicio.

---

##  Tecnologías Utilizadas

- **Docker & Docker Compose:** Containerización y orquestación
- **Node.js 18:** Runtime de JavaScript
- **React 18 + Vite:** Framework y bundler del frontend
- **Express.js:** Framework web para la API
- **MySQL 8.0:** Sistema de gestión de base de datos
- **Axios:** Cliente HTTP para peticiones
- **mysql2:** Driver de MySQL para Node.js

---

##  Variables de Entorno

### Backend (.env)
```env
PORT=5000
DB_HOST=mysql-carlos
DB_USER=carlos
DB_PASSWORD=carlos123
DB_NAME=db_carlos_ramos
```

---

##  Solución de Problemas

### El frontend no se conecta al backend
- Verificar que el backend esté corriendo: `docker compose ps`
- Ver logs del backend: `docker compose logs backend-carlos`
- Verificar que el puerto 5000 no esté ocupado

### El backend no se conecta a MySQL
- Verificar que MySQL esté "healthy": `docker compose ps`
- Ver logs de MySQL: `docker compose logs mysql-carlos`
- El backend tiene reintentos automáticos de conexión

### Los datos no persisten
- Verificar que el volumen exista: `docker volume ls`
- No usar `docker compose down -v` (elimina volúmenes)

---

##  Recursos Adicionales

- [Documentación oficial de Docker](https://docs.docker.com/)
- [Documentación de Docker Compose](https://docs.docker.com/compose/)
- [Node.js](https://nodejs.org/)
- [React](https://react.dev/)
- [Express.js](https://expressjs.com/)
- [MySQL](https://dev.mysql.com/doc/)

---

##  Autor

**Carlos Rafael Ramos Molina**  
Estudiante de Sistemas Operativos  
9° Cuatrimestre

---

##  Licencia

Este proyecto fue desarrollado con fines educativos para la materia de Sistemas Operativos.

---

**Fecha de entrega:** Octubre 2025