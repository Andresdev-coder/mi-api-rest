import express from "express";
import {obtenerUsuarios, crearUsuario} from "../controllers/usuarioController.js"

const router = express.Router()

// Definir las rutas
router.get('/', obtenerUsuarios); // GET http://localhost:10000/api/usuarios
router.post('/', crearUsuario);   // POST http://localhost:10000/api/usuarios

export default router