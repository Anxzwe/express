/* -------------------------------------------------------------------------------- */

//  Importaciones:

import mongoose from "mongoose";

/* -------------------------------------------------------------------------------- */

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        maxlength: 30,
        minlength: 2
    }
},{
    // Cuando se cree y cuando se modifique se guardaran en campos "createdAt" y "updateAt".
    timestamps: true
})

//  El nombre del modelo "category" es el que se utiliza para el "ref" de productos.
export default mongoose.model("category", categorySchema)

/* -------------------------------------------------------------------------------- */
