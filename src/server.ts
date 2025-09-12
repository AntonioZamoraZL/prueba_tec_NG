import  Express  from "express"
import cors from "cors"
import router from "./router"
import db from "./config/db"

//Concetar BD
async function connectDB() {
    try{
        await db.authenticate()
        db.sync()
        console.log('Conexion Exitosa')
    }catch (error){
        console.log(error)
        console.log('Hubo un problema con la BD')
    }
    
}
connectDB();
const server = Express()
server.use(cors())
server.use(Express.json())
server.use(Express.urlencoded({ extended: true }))
server.use('/api', router)

export default server