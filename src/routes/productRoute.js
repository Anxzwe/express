/* -------------------------------------------------------------------------------- */

//  Importaciones:

import express from "express"
import { createProduct, findProductByName, getProducts, findProductById, deleteProduct, updateProduct, getStatus } from "../controllers/productController.js"

/* -------------------------------------------------------------------------------- */

export const productRoute = express.Router()

productRoute.post("/create", createProduct)
productRoute.post("/name", findProductByName)
productRoute.get("/", getProducts)
productRoute.get("/find-by-id/:id", findProductById)
productRoute.put("/update/:id", updateProduct)
productRoute.delete("/delete/:id", deleteProduct)
productRoute.get("/status", getStatus)


/* -------------------------------------------------------------------------------- */
