import { Usuario } from "./../config/db.mjs"
import bc from 'bcrypt'
import md5 from "md5"
import { emailTransport,createValidationEmail } from "../helpers/email.mjs"
export const crearUsuario = async(req,res)=>{
    
    const {nombre,apellido,email,password,repassword} = req.body

    if([nombre,apellido,email,password,repassword].includes("")){
        res.status(209)
        return res.json({
            error:true,
            message:"Hay campos sin completar"
        })
    }

    if(!nombre || !apellido || !email || !password || !repassword){
        res.status(409)
        return res.json({
            error:true,
            message:"Datos indefinidos"
        })
    }

if(password !== repassword){
    res.status(409)
    res.json({
        error:true,
        message:'Las contraseñas no coinciden'
    })
}

    try{
        //hash password
        const salt = await bc.genSalt(10)
        const passwordHashed = await bc.hash(password, salt)

        //generar token md5

        const token = md5(email + passwordHashed)

        await emailTransport.sendMail(createValidationEmail('correo@habilitaciones.com',email,'habilitar Cuenta ',token))

        await Usuario.create({
          nombre,
          apellido,
          email,
          password: passwordHashed,
          token: token
        })
       
       return res.json({
            error:false,
            message:'Cuenta creada,se ha enviado un email al su correo'
        })

    }catch (e){
        res.status(409)
        res.json({
            error:true,
            message:'El email ya esta en uso'
            })
    }

}

export const iniciarSesion = async(req,res)=>{
    
    const {email,password} =req.body

    try{

        if(!email || !password){
            res.status(403)
            return res.json({
                error:true,
                message:"Hay campos sin completar"
            })
        }
 
       const usuario= await Usuario.findOne({
        where:{
            email:email
        }
       })
       if(!usuario){
        res.status(404)
        return res.json({
            error:true,
            message:"Usuario incorrecto"
        })
       }

       if(!usuario.status){
        res.status(403)
        return res.json({
            error:true,
            message:"Esta cuenta no esta habilitada"
        })
       }

       const checkPass = await bc.compare(password,usuario.password)

       if(!checkPass){
        res.status(403)
        return res.json({
            error:true,
            message:"usuario incorrecto"
        })
       }
     return res.json(usuario)

    }catch{
        res.status(500)
        res.json({
            error:false,
            message:"Hubo un error en el servidor"
        })
    }



    res.json({email, password})
}

export const obtenerUsuarios=async (req,res)=>{

    const usuarios = await Usuario.findAll()
    console.log(usuarios)


    res.json(usuarios)

}

export const habilitarUsuario=async (req,res)=>{
    
const {params}= req
const {token} = params

try{
 const usuario = await Usuario.findOne({
    where:{
          token
 }
})
if (!usuario){
    res.status(404)
    return res.json({
        error:true,
        message:"Usuario no encontrado"
    })
}
 await Usuario.update(
    {
        ...usuario,
        token:null,
        status:1
    },
    {
        where:{
            token:token
        }
    }
)
return res.json({
    error:false,
    message:'Cuenta activada'
})

}catch{
    res.status(500)
    res.json({
        error:true,
        message:"Hubo un error en el servidor"
    })
}


}