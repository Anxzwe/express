/* -------------------------------------------------------------------------------- */

//  Importaciones:

import Category from "../models/categoryModel.js"

/* -------------------------------------------------------------------------------- */

//  Crear categoria:

export const createCategoryService = async (name) => {

    const newCategory = new Category({ name })
    const savedCategory = await newCategory.save()
    return savedCategory

}

/* -------------------------------------------------------------------------------- */

//  Obtener todas las categorias.

export const getCategoriesService = async () => {

    const categories = await Category.find()

    if (categories.length === 0) {
        const error = new Error("No hay categorias")
        error.statusCode = 204
        throw error
    }

    return categories

}

/* -------------------------------------------------------------------------------- */

//  Eliminar categorias.

export const deleteCategoryService = async (id) => {

    const categoryExists = await Category.findOne({ _id: id })

    if (!categoryExists) {
        const error = new Error(`La categoria con el id: '${id}' no existe`)
        error.statusCode = 400
        throw error
    }

    const deletedCategory = await Category.deleteOne({ _id: id })
    return {deletedCategory, categoryDeleted: categoryExists}

}

/* -------------------------------------------------------------------------------- */
