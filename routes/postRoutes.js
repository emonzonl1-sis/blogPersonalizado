// Importamos las dependencias necesarias
const express = require("express");   // Framework para crear el servidor y manejar rutas
const multer = require("multer");     // Middleware para manejar la subida de archivos
const Post = require("../models/post"); // Importamos el modelo Post (definido en MongoDB con Mongoose)
const router = express.Router();      // Creamos un enrutador de Express para manejar las rutas de los posts

// Configuración de Multer (para subir imágenes)
// ==============================

// Definimos dónde y cómo se guardarán los archivos subidos
const storage = multer.diskStorage({
  // Carpeta de destino donde se guardarán las imágenes
  destination: function (req, file, cb) {
    cb(null, "public/uploads/");
  },
  // Nombre del archivo al guardarlo (usamos timestamp para evitar nombres repetidos)
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

// Creamos una instancia de multer con la configuración de almacenamiento
const upload = multer({ storage });

// RUTA: Crear un nuevo post
// Método: POST
// Ruta: "/"
// Funcionalidad: guarda un nuevo post en la base de datos con opción de imagen
router.post("/", upload.single("imagen"), async (req, res) => {
  try {
    // Creamos un nuevo documento Post con los datos enviados desde el formulario
    const newPost = new Post({
      titulo: req.body.titulo,   // Título del post
      email: req.body.email,     // Email del autor
      mensaje: req.body.mensaje, // Contenido del post
      // Si se subió una imagen, guardamos la ruta. Si no, será null
      imagen: req.file ? `/uploads/${req.file.filename}` : null
    });
    // Guardamos el nuevo post en la base de datos
    await newPost.save();

    // Respondemos con el post creado en formato JSON
    res.json(newPost);
  } catch (err) {
    // Si ocurre un error, enviamos un mensaje de error con código 500
    res.status(500).json({ error: "✖ Error al guardar el post" });
  }
});

// RUTA: Obtener todos los posts
// ==============================
// Método: GET
// Ruta: "/"
// Funcionalidad: devuelve todos los posts de la base de datos
router.get("/", async (req, res) => {
  try {
    // Buscamos todos los posts y los ordenamos por fecha de creación descendente (los más recientes primero)
    const posts = await Post.find().sort({ createdAt: -1 });

    // Respondemos con la lista de posts en formato JSON
    res.json(posts);
  } catch (err) {
    // Si ocurre un error, enviamos un mensaje de error con código 500
    res.status(500).json({ error: "✖ Error al obtener los posts" });
  }
});

// Exportamos el router para poder usar estas rutas en app.js o server.js
module.exports = router;
