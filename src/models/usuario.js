import mongoose from "mongoose";

const UsuarioSchema = new mongoose.Schema({
    nombre: {type: String, required: true},
    edad: {type: Number, required: true},
    email: {type: String, required: true, unique: true}
},{
    versionKey: false
});

export default mongoose.model("Usuario", UsuarioSchema)
