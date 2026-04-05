/* -------------------------------------------------------------------------------- */

//  Importaciones:

import mongoose from "mongoose"

/* -------------------------------------------------------------------------------- */

//  Enum de posibles estados para un producto:

export const statusEnum = ["DISPONIBLE", "NO DISPONIBLE", "DESCONTINUADO"]

/* -------------------------------------------------------------------------------- */

//  Esquema de productos:

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        // Si el cliente no me envia el dato, le respondo con el mensaje
        required: [true, "El campo de nombre es requirido"],
        minLength: 3,
        maxLength: 50,
        unique: true,
        lowercase: true,
        trim: true
    },

    // ------------------------------------------------ //

    price: {
        type: Number,
        required: [true, "El campo de precio es requerido"],
        // Minimo de precio
        min: [1, "El campo de precio debe ser un numero"]
    },

    // ------------------------------------------------ //

    //  Generamos un valor de ganancia.
    profitRate: {
        type: Number,
        //  +30% del valor de lista.
        default: 10,
        min: [1, "La ganancia debe ser igual o mayor a 1"]
    },

    // ------------------------------------------------ //

    description: {
        type: String,
        minLength: 5,
        maxLength: 200,
    },

    // ------------------------------------------------ //

    //  El status se lo maneja con un ENUM de posibles valores.
    status: {
        type: String,

        //  El campo validate sirve para generar una función de validación para nuestro campo.
        validate: {
            //  Validator contiene una función que permite validar algo del campo.
            validator: function (status) {
                return statusEnum.includes(status)
            },
            //  Props es el dato que nos llegó en status.
            message: props => `${props.value} no es un estatus valido.`
        }

    },

    // ------------------------------------------------ //

    //  Este seria el equivalente a la Foreign Key de bases de datos relacionales.
    //  "ref" es a que modelo se refiere, y cual modelo es dueño de ese ObjectId.
    category: { type: mongoose.Schema.Types.ObjectId, ref: "category" },

    // ------------------------------------------------ //

    stock: {
        type: Number,
        default: 0,
        min: [0, "El campo de stock no puede ser un número negativo"]
    },

    // ------------------------------------------------ //

    //  Campo destacado.

    highlighted: {
        type: Boolean,
        default: false
    }

})

/* -------------------------------------------------------------------------------- */

//  Metodos de instancia para diminuir el stock:
//  "amount" es la cantidad vendida que se resta del stock.
//  Este metodo queda guardado en el modelo y cuando se necesita se usa.
//  Esto no se ejecuto automaticamente, entonces se incluye donde se necesita restar stock.

productSchema.methods.decreaseStock = async function (amount) {

    if (amount <= 0) {
        throw new Error("La cantidad debe ser un valor positivo")
    }

    // ------------------------------------------------ //

    if (this.stock < amount) {
        throw new Error("No hay suficiente cantidad")
    }

    // ------------------------------------------------ //

    //  stock = stock - amount
    this.stock -= amount
    //  Se guarda en la db el nuevo valor.
    await this.save()

}

//  Atributos/propiedades virtuales, sirven para calcular el precio con la tasa de ganancia.
//  Permite generar un valor sin haberlo escrito en el esquema. Facilita mucho porque se pueden hacer calculos con nuestros propios valores.

productSchema.virtual("priceWithProfitRate").get(function () {

    //  Precio de salida que yo le muestro a mis clientes.
    //  Precio de lista * lo que yo quiero ganar.
    const profit = this.price * (1 + this.profitRate / 100)
    return profit
})

//   Es una configuracón para incluir las propiedades virtuales. Poder pasarlo a Json y a Objeto cuando se necesite trabajarlo en JS.
productSchema.set("toJSON", { virtuals: true })
productSchema.set("toObject", { virtuals: true })

/* -------------------------------------------------------------------------------- */

export default mongoose.model("product", productSchema)

/* -------------------------------------------------------------------------------- */
