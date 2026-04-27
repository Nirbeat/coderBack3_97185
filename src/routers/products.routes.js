import { json, Router, urlencoded } from "express";
import { deleteProductById, generateStockReport, getAllProducts, getProductById } from "../controllers/products.controllers.js";
import { productModel } from "../model/productModel.js";
import { uploader } from "../utils.js";
import { ensureAdmin } from "../middlewares/auth.middlewares.js";

const router = Router();

router.get("/", getAllProducts);
router.delete("/:pid", deleteProductById);

// ESTA RUTA DEBE SER SOLO PARA ADMINS
router.get("/stock", ensureAdmin, generateStockReport);
router.get("/:pid", getProductById);

router.use(urlencoded({ extended: true }));
router.use(json());

router.post("/",
    uploader.array("thumbnails", 10),
    async (req, res) => {
        try {
            const product = req.body;
            if (product.status == "on") {
                product.status = true
            } else {
                product.status = false
            }
            const newProduct = await productModel.create({ ...product, thumbnails: req.files?.map(file => file.filename) || [] });
            req.app.get("socketServer").emit("new-product", newProduct);
            res.status(200).json({ message: "producto agregado", newProduct });
        } catch (error) {
            res.status(500).json({ message: "error al agregar el producto", error });
        }
    });

router.put("/:pid", async (req, res) => {
    try {
        const update = req.body;
        const { pid } = req.params;
        const updatedProduct = await productModel.findByIdAndUpdate(pid, update);
        res.status(200).json({ message: "producto actualizado", updatedProduct });
    } catch (error) {
        res.status(500).json({ message: "error al actualizar el producto", error });
    }
});
export default router;