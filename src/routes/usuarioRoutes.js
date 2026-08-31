import express from "express";
import { obtenerUsuarios, crearUsuario, eliminarUsuario } from "../controllers/usuarioController.js"

const router = express.Router()

// Definir las rutas
router.get('/', obtenerUsuarios); // GET http://localhost:10000/api/usuarios
router.post('/', crearUsuario);   // POST http://localhost:10000/api/usuarios
router.delete('/:id', eliminarUsuario); // DELETE http://localhost:10000/api/usuarios/:id

export default router
