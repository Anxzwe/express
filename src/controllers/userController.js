/* -------------------------------------------------------------------------------- */

//  Importaciones:

import { createUserService, deleteUserService, getUsersService, updateUserService, validateUserService } from "../services/userServices.js"

/* -------------------------------------------------------------------------------- */

//  Anotaciones:

//  Controladores. Actuan como intermediario entre cliente y la logica de la aplicación. Recibe solicitudes, las procesa y responde.
//  Estos controladores incluyen a los servicios.
//  CRUD. Create Read Update Delete.

/* -------------------------------------------------------------------------------- */

//  Crear usuario:

export const createUser = async (req, res) => {

    try {

        const response = await createUserService(req.body)
        res.status(201).json(response)

    } catch (error) {

        return res.status(500).json({ message: "Internal server error", error: error.message })

    }

}

/* -------------------------------------------------------------------------------- */

//  Obtener todos los usuarios:

export const getUsers = async (req, res) => {

    try {

        const users = await getUsersService()
        res.status(200).json(users)

    } catch (error) {

        if (error.statusCode === 204) {
            return res.sendStatus(error.statusCode)
        }

        return res.status(500).json({ message: "Internal server error", error: error.message })

    }

}

/* -------------------------------------------------------------------------------- */

//  Eliminar usuarios:

export const deleteUser = async (req, res) => {

    try {
        //  Se obtiene el id por el path param.
        //  api/user/delete/:id

        const userId = req.params.id
        const result = await deleteUserService(userId)
        return res.status(200).json(result)

    } catch (error) {

        if (error.statusCode === 404) {
            return res.status(error.statusCode).json({ message: error.message })
        }

        return res.status(500).json({ message: "Internal server error", error: error.message })
    }

}

/* -------------------------------------------------------------------------------- */

//  Actualizar un usuario:

export const updateUser = async (req, res) => {

    try {

        const userId = req.params.id
        const updatedUser = await updateUserService(userId, req.body)
        return res.status(201).json(updatedUser)

    } catch (error) {

        if (error.statusCode === 404) {
            return res.status(404).json({ message: error.message })
        }

        return res.status(500).json({ message: "Internal server error", error: error.message })

    }

}

/* -------------------------------------------------------------------------------- */

//  Autenticar/Validar al usuario:

export const validate = async (req, res) => {

    try {

        //  Debemos tomar los datos que nos mandan en el req.
        const { email, password } = req.body
        const result = await validateUserService(email, password)
        return res.status(200).json(result)

    } catch (error) {

        if (error.statusCode === 400) {
            return res.status(error.statusCode).json({ message: error.message })
        }

        return res.status(500).json({ message: "Internal server error", error: error.message })
    }

}

/* -------------------------------------------------------------------------------- */
