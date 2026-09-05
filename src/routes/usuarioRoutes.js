import express from "express";
import { obtenerUsuarios, obtenerUsuarioPorId, crearUsuario, eliminarUsuario } from "../controllers/usuarioController.js"

const router = express.Router()

// Definir las rutas
router.get('/', obtenerUsuarios); // GET http://localhost:10000/api/usuarios
router.get('/:id', obtenerUsuarioPorId); // GET http://localhost:10000/api/usuarios/:id
router.post('/', crearUsuario);   // POST http://localhost:10000/api/usuarios
router.delete('/:id', eliminarUsuario); // DELETE http://localhost:10000/api/usuarios/:id

export default router
