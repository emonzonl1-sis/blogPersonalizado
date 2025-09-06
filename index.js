// Importación de dependencias
// ==============================
const express = require("express");         // Framework para crear el servidor y manejar rutas
const mongoose = require("mongoose");       // ODM para conectar y trabajar con MongoDB
const bodyParser = require("body-parser");  // Middleware para procesar datos JSON en las peticiones
const cors = require("cors");               // Middleware para habilitar solicitudes desde otros dominios (Cross-Origin)
const path = require("path");               // Módulo nativo de Node.js para trabajar con rutas de archivos
const postRoutes = require("./routes/postRoutes"); // Rutas específicas para manejar los posts (API)

// Configuración de la aplicación
// ==============================
const app = express();

// Middlewares
// ==============================
// Habilita CORS para permitir que el frontend (en otro dominio/puerto) acceda al backend
app.use(cors());

// Permite recibir y procesar peticiones con formato JSON en el body
app.use(bodyParser.json());

// Sirve archivos estáticos desde la carpeta "public" (ej: imágenes, CSS, JS del frontend)
app.use(express.static("public"));

// Conexión a MongoDB
// ==============================
// Conexión a la base de datos "mi_blog" en el servidor local de MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/mi_blog", {
  useNewUrlParser: true,       // Usa el nuevo parser de URL (mejor compatibilidad)
  useUnifiedTopology: true,    // Maneja la topología de la conexión de forma moderna
})
.then(() => console.log("✔ MongoDB conectado")) // Mensaje si la conexión es exitosa
.catch(err => console.error(err));            // Manejo de error si falla la conexión

// Rutas de la API
// Prefijo "/api/posts" → todas las rutas relacionadas con posts estarán aquí
app.use("/api/posts", postRoutes);

// Ruta principal para el FrontEnd
// Cuando un usuario entre a "http://localhost:3000/",
// se le devolverá el archivo index.html desde la carpeta "public"
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Inicialización del servidor
const PORT = 3000; // Puerto en el que se ejecutará el servidor
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
