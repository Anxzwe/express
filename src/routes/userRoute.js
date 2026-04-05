/* -------------------------------------------------------------------------------- */

//  Importaciones:

import express from "express"
import { createUser, getUsers, deleteUser, updateUser, validate } from "../controllers/userController.js"

/* -------------------------------------------------------------------------------- */


//  Creamos el enrutador
//  Va a controlar el conjunto de rutas.
//  Orienta a una entidad.

export const userRoute = express.Router()
//                Enrutador de exprees router

//  Los endpoints -> http://localhost:3000/api/user/create

//  Endpoints:

// Verbo http +  path + controller + service
userRoute.post("/create", createUser)
//  Da permiso para crear rutas.
//  "userRoute"

//  Le sigue el verbo http.
//  "post"

//  Después el path.
//  "/create"

//  Por último el controlador. 
//  "createUser"

userRoute.get("/getUsers", getUsers)
userRoute.delete("/deleteUser/:id", deleteUser)
userRoute.patch("/updateUser/:id", updateUser)
userRoute.post("/login", validate)