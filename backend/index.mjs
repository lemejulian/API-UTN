import express from "express"
import {
  crearUsuario,
  iniciarSesion,
  habilitarUsuario,
  obtenerUsuarios,
  recuperarPassword,
  cambiarPassword,
  desactivarCuenta
} from "./controllers/UsuariosControllers.mjs"

const app = express()

// Middleware
app.use(express.json())

// Crear cuenta
app.post("/auth/crear-cuenta", crearUsuario)

// Login
app.post("/auth/login", iniciarSesion)

// Validar cuenta
app.get("/auth/validar-cuenta/:token", habilitarUsuario)

// Recuperar password
app.post("/auth/recuperar-password", recuperarPassword)

// Restablecer password
app.put("/auth/restablecer-password/:token", cambiarPassword)

// Desactivar cuenta
app.put("/auth/desactivar-cuenta/:id", desactivarCuenta)

/* ===================== USUARIOS ===================== */

// Listar usuarios
app.get("/usuarios", obtenerUsuarios)

/* ===================== SERVER ===================== */

app.listen(8000, () => {
  console.log("Servidor corriendo en http://localhost:8000")
})
