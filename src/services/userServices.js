/* -------------------------------------------------------------------------------- */

//  Importaciones:

import { SECRET } from "../../config.js"
import User from "../models/userModel.js"
import { findUserByIdAndCheck } from "../utils/userHelpers.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

/* -------------------------------------------------------------------------------- */

//  Crear usuario:

export const createUserService = async (userData) => {

    const userExists = await User.findOne({ email: userData.email })

    if (userExists) {
        throw new Error("El usuario con este email ya existe")
    }

    const newUser = new User(userData)
    await newUser.save()

    return { message: "Usuario creado" }
}

/* -------------------------------------------------------------------------------- */

// Obtener usuario:

export const getUsersService = async () => {

    const users = await User.find()

    //  Validación por si no hay usuarios.
    if (users.length === 0) {

        //  Armando el error con su mensaje y su codigo de estado.
        const error = new Error("No hay usuarios")
        error.statusCode = 204
        throw error

    }

    return users
}

/* -------------------------------------------------------------------------------- */

//  Borrar usuario:

export const deleteUserService = async (userId) => {

    //  Validar
    await findUserByIdAndCheck(userId)

    await User.findByIdAndDelete(userId)

    return { message: "Usuario elimando" }

}

/* -------------------------------------------------------------------------------- */

//  Actualizar usuario:

export const updateUserService = async (userId, updateData) => {

    await findUserByIdAndCheck(userId)

    const updatedUser = await User.findByIdAndUpdate({ _id: userId }, updateData, { new: true })

    return updatedUser

}

/* -------------------------------------------------------------------------------- */

//  Validación de usuario:

export const validateUserService = async (email, password) => {

    //  Validar si email y password llegaron.

    if (!(email && password)) {
        const error = new Error("Falta un campo")
        error.statusCode = 400
        throw error
    }

    const userFound = await User.findOne({ email })

    if (!userFound) {
        const error = new Error("El email o la contraseña son incorrectos")
        error.statusCode = 400
        throw error
    }

    // ------------------------------------------------ //

    //  Comparar la constraseña que llega contra la guardada en la base de datos.
    //  Encripta la contraseña del request y la compara con la de la base de datos.

    if (!bcrypt.compareSync(password, userFound.password)) {
        const error = new Error("El email o la contraseña son incorrectos")
        error.statusCode = 400
        throw error
    }

    //  Payload es la información que le cargamos al token.
    const payload = {
        userId: userFound._id,
        userEmail: userFound.email
    }

    //  El token tiene validez una vez firmado.
    //  Sign necesita: payload, secret y la duración del token.
    const token = jwt.sign(payload, SECRET, { expiresIn: "1h" })

    return { message: "Logged in", token }

}

/* -------------------------------------------------------------------------------- */
