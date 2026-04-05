/* -------------------------------------------------------------------------------- */

//  Importaciones:

import categoryModel from "../models/categoryModel.js"

/* -------------------------------------------------------------------------------- */

export const createCategoryService = async (name) => {

    const newCategory = new categoryModel({ name })
    const savedCategory = await newCategory.save()
    return savedCategory
    
}

/* -------------------------------------------------------------------------------- */
