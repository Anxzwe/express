/* --------------------------------------------------------------------------------------- */

// Mongoose es el ODM. Object Document Mapping.

import mongoose from "mongoose";
import { DATABASE_NAME, MONGODB_URI } from "./config.js";


/* --------------------------------------------------------------------------------------- */

// Crear la conexion a la base de datos.

export const connectDB = async () => {
    try {
        // Nos conectamos a la URI de Mongodb
        // Local host = 127.0.0.1
        await mongoose.connect(MONGODB_URI + DATABASE_NAME)
        console.log("Base de datos conectada")
    } catch (error) {
        console.error("Error tratando de conectar a la base de datos.", error)
        // Si falla tenemos que salir de la ejecución.
        process.exit(1)
    }
}

/* --------------------------------------------------------------------------------------- */
