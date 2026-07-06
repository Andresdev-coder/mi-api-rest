import Usuario from "../models/usuario.js"

// 1. Obtener todos los usuarios (Mismo resultado que db.usuarios.find())
export const obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.find();
        res.status(200).json(usuarios);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener usuarios', error: error.message });
    }
};

// 2. Crear un nuevo usuario (Equivalente a tu insert, pero desde la API)
export const crearUsuario = async (req, res) => {
    try {
        const nuevoUsuario = new Usuario(req.body);
        const usuarioGuardado = await nuevoUsuario.save();
        res.status(201).json(usuarioGuardado);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al guardar el usuario', error: error.message });
    }
};