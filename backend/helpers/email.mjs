import nodemailer from "nodemailer"

export const emailTransport = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 587,
    secure: false,
    auth: {
        user: "cc326ed1655937",
        pass: "7a0218fefa2ce5"
    }
})

export const createValidationEmail = (from, to, subject, token) => ({
    from,
    to,
    subject,
    html: `
        <h2>Bienvenido a JoinOn</h2>
        <p>Haz clic para activar tu cuenta:</p>
        <a href="http://localhost:8000/auth/validar-cuenta/${token}">
            Activar cuenta
        </a>
    `
})

export const createRecoveryEmail = (from, to, subject, token) => ({
    from,
    to,
    subject,
    html: `
        <h2>Recuperar contraseña</h2>
        <p>Haz clic para cambiar tu contraseña:</p>
        <a href="http://localhost:8000/auth/restablecer-password/${token}">
            Recuperar contraseña
        </a>
    `
})
