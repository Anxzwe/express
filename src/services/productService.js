/* -------------------------------------------------------------------------------- */

//  Importaciones:

import Product, { statusEnum } from "../models/productModel.js"

/* -------------------------------------------------------------------------------- */

//  Crear producto:

export const createProductService = async (productData) => {

    const newProduct = new Product(productData)
    const savedProduct = await newProduct.save()
    return savedProduct
}

/* -------------------------------------------------------------------------------- */

//  Obtener todos los productos:

export const getProductsService = async () => {

    //  En los productos tenemos categoria que es un esquema aparte entonces se necesita populate para traer los datos de category
    const products = await Product.find().populate("category")
    if (products.length === 0) {
        const error = new Error("No hay productos")
        error.statusCode = 204
        throw error
    }

    return products
}

/* -------------------------------------------------------------------------------- */

//  Buscar producto por el nombre:

export const findProductByNameService = async (name) => {

    // El modelo ya maneja trim y lowercase automaticamente.
    // Regex hace busqueda parcial y el " $options: 'i' " hace que pueda buscar sin importar si la palabra está en mayusculas o minusculas.

    const productExist = await Product.find({
        name: { $regex: name, $options: 'i' }
    })

    if (!productExist) {
        const error = new Error(`Product ${name} doesn't exist`)
        error.statusCode = 400;
        throw error;
    }

    return { productExist }

}

/* -------------------------------------------------------------------------------- */

export const findProductByIdService = async (productId) => {

    // El modelo ya maneja trim y lowercase automaticamente.

    const productExist = await Product.findOne({ _id: productId })

    if (!productExist) {
        const error = new Error(`Product ${productId} doesn't exist`)
        error.statusCode = 400;
        throw error;
    }

    return { productExist }

}

/* -------------------------------------------------------------------------------- */

//  Actualizar producto:

export const updateProductService = async ( productId, updatedData ) => {

    const productExist = await Product.findOne({ _id: productId})
    
    if (!productExist) {
        new Error("El producto que se está tratando de actualizar no existe")
        error.statusCode = 400
        throw error
    }

    const updatedProduct = await Product.findByIdAndUpdate(
        {_id: productId},
        updatedData,
        {new: true},
    )

    return {updatedData}

}

/* -------------------------------------------------------------------------------- */

//  Eliminar producto:

export const deleteProductService = async (productId) => {

    const productExist = await Product.findOne({ _id: productId})

    if (!productExist) {
        const error = new Error(`El producto: ' ${productId} ' no existe`)
        error.statusCode = 400;
        throw error;
    }

    const deletedProduct = await Product.findByIdAndDelete(productId)

    return {message: "Producto eliminado", deletedProduct}

}

/* -------------------------------------------------------------------------------- */

//  Traer los estatus:

export const getStatusService = async () => {
    return statusEnum
}