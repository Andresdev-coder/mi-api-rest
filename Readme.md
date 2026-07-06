#  API REST de Usuarios (Node.js, Express & MongoDB)

API RESTful desarrollada como evidencia de aprendizaje para el programa **Análisis y Desarrollo de Software (ADSO)** del **SENA**.

El proyecto permite gestionar usuarios mediante operaciones CRUD utilizando **Node.js**, **Express.js** y **MongoDB**, implementando una arquitectura modular basada en el patrón Modelo-Controlador (MVC) y el estándar moderno de JavaScript (**ES Modules**).

---

#  Características

- Gestión de usuarios mediante una API REST.
- Arquitectura modular y organizada.
- Integración con MongoDB usando Mongoose.
- Uso de ES Modules.
- Configuración mediante variables de entorno (.env).
- Reinicio automático del servidor con Nodemon.
- Gestión de dependencias con pnpm.

---

#  Tecnologías Utilizadas

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Nodemon
- pnpm

---

# 📂 Estructura del Proyecto

```text
MI-API-REST/
│
├── node_modules/
├── src/
│   ├── config/
|   |    └── db.js
│   ├── controllers/
│   │   └── usuarioController.js
│   ├── models/
│   │   └── usuario.js
│   ├── routes/
│   │   └── usuarioRoutes.js
│   └── app.js
│
├── .env
├── .gitignore
├── package.json
├── pnpm-lock.yaml
└── README.md
```

## Descripción de la estructura

| Carpeta / Archivo | Descripción |
|-------------------|-------------|
| **config** | Configuración general del proyecto. |
| **controllers** | Contiene la lógica de negocio de la aplicación. |
| **models** | Define los modelos y esquemas de MongoDB mediante Mongoose. |
| **routes** | Define las rutas y los endpoints de la API. |
| **app.js** | Punto de entrada de la aplicación y configuración del servidor. |

---

#  Requisitos Previos

Antes de ejecutar el proyecto debes tener instalado:

- Node.js
- pnpm
- MongoDB Community Server o MongoDB Compass

---

# 📥 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/Andresdev-coder/mi-api-rest.git
```

### 2. Ingresar al proyecto

```bash
cd mi-api-rest
```

### 3. Instalar las dependencias

```bash
pnpm install
```

---

# 🔐 Variables de Entorno

Crear un archivo llamado **.env** en la raíz del proyecto con el siguiente contenido:

```env
PORT=10000
MONGODB_URI=mongodb://127.0.0.1:27017/api_rest
```

---

# ▶ Ejecución del Proyecto

Iniciar el servidor en modo desarrollo:

```bash
pnpm start
```

Si la conexión fue exitosa aparecerán mensajes similares a:

```text
¡Conectado con éxito a MongoDB!
Servidor corriendo en http://localhost:10000
```

---

# 📡 Endpoints Disponibles

## Obtener todos los usuarios

**GET**

```http
http://localhost:10000/api/usuarios
```

---

## Crear un usuario

**POST**

```http
http://localhost:10000/api/usuarios
```

### Body (JSON)

```json
{
    "nombre": "Usuario",
    "edad": 30,
    "email": "usuario@gmail.com"
}
```

---

#  Pruebas

La API puede probarse mediante herramientas como:

- Postman
- Thunder Client (Visual Studio Code)
- Insomnia

---

#  Dependencias del Proyecto

## Dependencias

- express
- mongoose
- dotenv

## Dependencias de desarrollo

- nodemon

---

# 👨‍💻 Autor

**Logicadev**

Proyecto desarrollado como evidencia de aprendizaje para el programa **Análisis y Desarrollo de Software (ADSO)** del **Servicio Nacional de Aprendizaje (SENA)**.

---

# 📄 Licencia

Este proyecto tiene fines académicos y educativos.