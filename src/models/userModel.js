/* -------------------------------------------------------------------------------- */

//  Importaciones:

import mongose from "mongoose"
import { isGoodPassword } from "../utils/validators.js"
import bcrypt from "bcrypt"

/* -------------------------------------------------------------------------------- */

//  Crear el esquema de usuario.
//  Siempre al crear un esquema nuevo funciona igual. Solo se le cambia el nombre que se le vaya a dar al esquema. Ej: "productSchema".

const userSchema = new mongose.Schema({

    //  Nombre de los atributos.
    name: {
        //  Type es el tipo de dato que va a llegar. / (Validación) /
        type: String,
        //  requiere si el dato es obligatorio. / (Validación) /
        required: true,
        //  El maximo de caracteres que puede llegar a tener el nombre. / (Validación) /
        maxlength: 20,
        //  El minimo de caracteres que puede llegar a tener el nombre. / (Validación) /
        minlength: 2,
        //  trim le saca los espacios en blanco adelante y atrás. / (Conversión) /
        trim: true,
        // lowercase pasa todo el dato a minisculas. / (Conversión) /
        lowercase: true,
    },

    // ------------------------------------ //

    lastName: {
        type: String,
        required: true,
        maxlength: 20,
        minlength: 2,
        trim: true,
        lowercase: true
    },

    // ------------------------------------ //

    email: {
        type: String,
        required: true,
        maxlength: 30,
        minlength: 6,
        unique: true,
        trim: true,
        lowercase: true,
        //  Hace un regex. Se asegura que el email que se está ingresando sea valido.
        match: /^\S+@\S+\.\S+$/
    },

    // ------------------------------------ //

    age: {
        type: Number,
        required: true,
        min: 16,
        max: 100,
    },

    // ------------------------------------ //

    password: {
        required: true,
        type: String,
        validate: {
            validator: function (value) {
                return isGoodPassword(value)
            },
            message: "La contraseña debe tener al menos una letra mayuscula, una minuscula, tener de 6 a 12 caracteres y un número."
        }
    }

    // ------------------------------------ //

}, {
    // Cuando se cree y cuando se modifique se guardaran en campos "createdAt" y "updateAt".
    timestamps: true
})

/* -------------------------------------------------------------------------------- */

//  Moongosse permite encriptar antes de guardar la password.

userSchema.pre("save", function() {
    // Encriptamos la password antes de guardarla
    this.password = bcrypt.hashSync(this.password, 10)
})

/* -------------------------------------------------------------------------------- */

// Exportamos el modelo.
//  El export tiene que estar a lo último de todo porque sino falla todo.
// "user" es la coleccion con la que elijo trabajar.
export default mongose.model("user", userSchema)
