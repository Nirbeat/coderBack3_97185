import { json, Router, urlencoded } from "express";
import { updateProductById, deleteProductById, generateStockReport, getAllProducts, getProductById, createProduct } from "../controllers/products.controllers.js";
import { uploader } from "../utils.js";
import { ensureAdmin } from "../middlewares/auth.middlewares.js";
import { validateObjectIdFormat } from "../middlewares/products.middlewares.js";

const router = Router();
/**
 * "/"obtiene todos
 * "/" crea producto
 * 
 * "/:pid" obtiene por id
 * "/:pid" actualiza por id
 * "/:pid" elimina por id
 */

router.route("/:pid")
    .all(validateObjectIdFormat)
    .get(getProductById)
    .put(json(), urlencoded({ extended: true }), updateProductById)
    .delete(deleteProductById);

router.get("/", getAllProducts);

router.post("/", json(), urlencoded({ extended: true }), uploader.array("thumbnails", 10), createProduct);

router.get("/stock", ensureAdmin, generateStockReport);

export default router;