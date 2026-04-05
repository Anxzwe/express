/* -------------------------------------------------------------------------------- */

//  Importaciones:

import jwt from "jsonwebtoken"
import { SECRET } from "../../config.js"

/* -------------------------------------------------------------------------------- */

//  Función que verifica y valida que el token sea correcto y funcional sin estar vencido.

export function verifyToken(token) {

    try {

        const decoded = jwt.verify(token, SECRET)
        return decoded

    } catch (error) {

        throw new Error("Token invalido")

    }

}

/* -------------------------------------------------------------------------------- */
