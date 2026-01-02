import express from 'express'
import {crearUsuario,iniciarSesion,obtenerUsuarios,habilitarUsuario } from "./controllers/UsuariosControllers.mjs"
import { Usuario } from './config/db.mjs'

const app = express()

app.use(express.json())//lea los json

app.post("/crear_cuenta", crearUsuario)
app.post('/iniciar_sesion', iniciarSesion)
app.get("/habilitar/:token",habilitarUsuario)


app.get("/",obtenerUsuarios)



app.listen(8000,function(){

console.log("servidor iniciado")
})
