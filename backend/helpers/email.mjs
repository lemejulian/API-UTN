import nodemailer from 'nodemailer'

export const emailTransport = nodemailer.createTransport({
    host:"sandbox.smtp.mailtrap.io",
    port:465,
    secure:false,
    auth:{
        user:"cc326ed1655937",
        pass:"7a0218fefa2ce5"
    }
})

export const createValidationEmail = (from,to,subject,token)=>{

    return {
        from:from,
        to:to,
        subject:subject,
        html:`<div>
             <h1>Bienvenido a JoinOn</h1>
             <p>Para habilitar la cuenta abre el siguiente enlace <a href="http://localhost:8000/habilitar/${token}">Link</a></p>
        </div>`
    }   
}
       