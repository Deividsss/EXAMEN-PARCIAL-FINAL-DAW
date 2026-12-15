# SAMANIEGO QUISPE DEIVID WILLIAN

# Evaluacion Final: Sistema de Estudiantes

Aplicacion web desarrollada con React, Spring Boot, Spring Security, JWT y MySQL para gestionar usuarios y estudiantes.

## Pregunta 1: autenticacion JWT

- Endpoint `POST /register` para registrar usuarios.
- Endpoint `POST /login` para autenticar usuarios.
- Contraseñas cifradas con BCrypt.
- Generacion de tokens JWT con clave configurable.
- Filtro JWT para validar el `Authorization: Bearer <token>` en las solicitudes protegidas.
- Sesiones stateless configuradas con Spring Security.

## Pregunta 2: persistencia de datos

- Entidad JPA `Usuario` con nombre de usuario y contraseña cifrada.
- Entidad JPA `Estudiante` con:
  - id
  - codigo
  - dni
  - nombres
  - apellidos
  - correoElectronico
  - carreraProfesional
- Repositorios Spring Data JPA.
- Conexion a MySQL mediante variables de entorno.
- Script SQL de base de datos en `database/schema.sql`.

## Pregunta 3: CRUD REST

- `GET /students`: lista los estudiantes.
- `POST /students`: registra un estudiante.
- `PUT /students/{id}`: actualiza un estudiante.
- `DELETE /students/{id}`: elimina un estudiante.
- Validacion de datos con Jakarta Validation.
- Manejo de conflictos por codigo, DNI o correo electronico duplicado.

## Pregunta 4: frontend React

- Aplicacion React separada en la carpeta `frontend`.
- Pantalla de inicio de sesion.
- Formulario de registro de estudiantes.
- Tabla responsive de estudiantes.
- Acciones de editar y eliminar.
- Estilos limpios y adaptables a dispositivos moviles.

## Pregunta 5: integracion frontend-backend

- Cliente HTTP con Axios.
- Configuracion de CORS para el frontend.
- Token JWT almacenado en `LocalStorage`.
- Interceptor Axios que agrega el token a cada solicitud.
- Operaciones CRUD consumidas desde el backend.
- Manejo de errores y mensajes de estado.

## Estructura del proyecto

```text
EVALUACIONFINALDAW/
├── backend/        Aplicacion Spring Boot
├── frontend/       Aplicacion React con Vite
├── database/       Script SQL de MySQL
└── README.md       Informe del proyecto
```

## Requisitos

- Java 27
- Maven 3.9.15
- Node.js y npm
- MySQL

## Configuracion del backend

Desde `backend/src/main/resources/application.properties` se pueden configurar las variables:

- `DB_PORT`
- `DB_USER`
- `DB_PASSWORD`
- `JWT_SECRET`
- `JWT_EXPIRATION_MS`

Ejemplo:

```bash
set DB_PORT=3306
set DB_USER=root
set DB_PASSWORD=tu_password
set JWT_SECRET=una-clave-secreta-de-al-menos-32-caracteres
```

Ejecutar:

```bash
cd backend
mvn spring-boot:run
```

El backend quedara disponible en `http://localhost:8080`.

## Base de datos

Ejecutar el script:

```text
database/schema.sql
```

El script crea la base `eval_final` y las tablas `usuarios` y `estudiantes`.

## Configuracion del frontend

```bash
cd frontend
npm install
npm run dev
```

El frontend quedara disponible en `http://localhost:5173`.

## Construccion y validacion

Backend:

```bash
cd backend
mvn clean test-compile
```

Frontend:

```bash
cd frontend
npm run build
```
