import { Sequelize,DataTypes } from "sequelize";

// conexion a db

const  sq = new Sequelize({
    dialect : 'sqlite',
    storage: "./database/mi_db.sqlite" 
})

//modelo usuario
export const Usuario = sq.define("usuario",{
    nombre:DataTypes.STRING,
    apellido:DataTypes.STRING,
    password:DataTypes.STRING,
    email:{
        type:DataTypes.STRING,
        unique:true,
    },
    token:{
        type:DataTypes.STRING,
        default: "",
        unique: true
    },
    status:{
        type:DataTypes.TINYINT,
        default:0
    }

})

//creacion de DB y tablas
async function sincronizar() {
    await sq.sync()
}

sincronizar()