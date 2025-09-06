// Importación de dependencias
// ==============================
const mongoose = require("mongoose"); 
// Importamos mongoose, que es la librería para conectar y trabajar con MongoDB.

// Definición del esquema (Schema)
// ==============================
const PostSchema = new mongoose.Schema({
  // Campo "titulo": de tipo String y obligatorio
  titulo: { type: String, required: true },

  // Campo "email": de tipo String y obligatorio
  email: { type: String, required: true },

  // Campo "mensaje": de tipo String y obligatorio
  mensaje: { type: String, required: true },

  // Campo "imagen": de tipo String, no es obligatorio (almacena la ruta de la imagen)
  imagen: { type: String } 
}, 

// Opciones adicionales del esquema
// ==============================
{ timestamps: true }); 
// La opción "timestamps" agrega automáticamente los campos "createdAt" y "updatedAt"
// para saber cuándo se creó y cuándo se modificó cada documento.

// Creación del modelo
// ==============================
module.exports = mongoose.model("Post", PostSchema); 
// Exportamos el modelo "Post", que usará el esquema definido.
// En MongoDB, este modelo se guardará en la colección "posts" (en plural automáticamente).
