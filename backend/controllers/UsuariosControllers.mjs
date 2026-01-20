import { Usuario } from "../config/db.mjs"
import bcrypt from "bcrypt"
import md5 from "md5"
import {
    emailTransport,
    createValidationEmail,
    createRecoveryEmail
} from "../helpers/email.mjs"

/* ============================
   CREAR USUARIO
============================ */
export const crearUsuario = async (req, res) => {
    try {
        const { nombre, apellido, email, password, repassword } = req.body

        if (!nombre || !apellido || !email || !password || !repassword) {
            return res.status(400).json({ error: true, message: "Datos incompletos" })
        }

        if (password !== repassword) {
            return res.status(400).json({ error: true, message: "Las contraseñas no coinciden" })
        }

        const existe = await Usuario.findOne({ where: { email } })
        if (existe) {
            return res.status(409).json({ error: true, message: "Email ya registrado" })
        }

        const hash = await bcrypt.hash(password, 10)
        const token = md5(email + Date.now())

        await Usuario.create({
            nombre,
            apellido,
            email,
            password: hash,
            token,
            status: 0
        })

        await emailTransport.sendMail(
            createValidationEmail(
                "no-reply@joinon.com",
                email,
                "Activar cuenta",
                token
            )
        )

        res.json({ error: false, message: "Cuenta creada, revisa tu email" })

    } catch (error) {
        res.status(500).json({ error: true, message: "Error del servidor" })
       }
}

/* ============================
   VALIDAR CUENTA
============================ */
export const habilitarUsuario = async (req, res) => {
    try {
        const { token } = req.params

        const usuario = await Usuario.findOne({ where: { token } })
        if (!usuario)
            return res.status(404).json({ error: true, message: "Token inválido" })

        await Usuario.update(
            { status: 1, token: null },
            { where: { token } }
        )

        res.json({ error: false, message: "Cuenta activada correctamente" })

    } catch {
        res.status(500).json({ error: true, message: "Error del servidor" })
    }
}

/* ============================
   LOGIN
============================ */
export const iniciarSesion = async (req, res) => {
    try {
        const { email, password } = req.body

        const usuario = await Usuario.findOne({ where: { email } })
        if (!usuario)
            return res.status(404).json({ error: true, message: "Usuario no encontrado" })

        if (!usuario.status)
            return res.status(403).json({ error: true, message: "Cuenta no activada" })

        const ok = await bcrypt.compare(password, usuario.password)
        if (!ok)
            return res.status(403).json({ error: true, message: "Contraseña incorrecta" })

        res.json(usuario)

    } catch {
        res.status(500).json({ error: true, message: "Error del servidor" })
    }
}

/* ============================
   RECUPERAR PASSWORD
============================ */
export const recuperarPassword = async (req, res) => {
    try {
        const { email } = req.body

        const usuario = await Usuario.findOne({ where: { email } })
        if (!usuario)
            return res.status(404).json({ error: true, message: "Email no registrado" })

        const token = md5(email + Date.now())

        await Usuario.update({ token }, { where: { email } })

        await emailTransport.sendMail(
            createRecoveryEmail(
                "no-reply@joinon.com",
                email,
                "Recuperar contraseña",
                token
            )
        )

        res.json({ error: false, message: "Email enviado" })

    } catch {
        res.status(500).json({ error: true, message: "Error del servidor" })
    }
}

/* ============================
   CAMBIAR PASSWORD
============================ */
export const cambiarPassword = async (req, res) => {
    try {
        const { token } = req.params
        const { password } = req.body

        const usuario = await Usuario.findOne({ where: { token } })
        if (!usuario)
            return res.status(404).json({ error: true, message: "Token inválido" })

        const hash = await bcrypt.hash(password, 10)

        await Usuario.update(
            { password: hash, token: null },
            { where: { token } }
        )

        res.json({ error: false, message: "Contraseña actualizada" })

    } catch {
        res.status(500).json({ error: true, message: "Error del servidor" })
    }
}

/* ============================
   LISTAR USUARIOS
============================ */
export const obtenerUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.findAll()
        res.json(usuarios)
    } catch {
        res.status(500).json({ error: true, message: "Error al obtener usuarios" })
    }
}

/* ============================
   DESACTIVAR CUENTA
============================ */
export const desactivarCuenta = async (req, res) => {
    try {
        const { id } = req.params

        const usuario = await Usuario.findByPk(id)
        if (!usuario) {
            return res.status(404).json({
                error: true,
                message: "Usuario no encontrado"
            })
        }

        await Usuario.update(
            { status: 0 },
            { where: { id } }
        )

        res.json({
            error: false,
            message: "Cuenta desactivada correctamente"
        })

    } catch (error) {
        res.status(500).json({
            error: true,
            message: "Error del servidor"
        })
    }
}
