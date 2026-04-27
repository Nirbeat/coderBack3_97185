import { productModel } from "../model/productModel.js";

export async function getAllProducts(req, res) {
    try {
        const { category } = req.query;
        const products = await productModel.find(category ? { category } : {});
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: "error al obtener los productos", error });
    }
}

export async function deleteProductById(req, res) {
    try {
        const { pid } = req.params;
        const deletedProduct = await productModel.findByIdAndDelete(pid);
        res.status(200).json({ message: "producto borrado", deletedProduct });
    } catch (error) {
        res.status(500).json({ message: "error al borrar el producto", error });
    }
}

export async function generateStockReport(req, res) {
    try {
        const stock = await productModel.aggregate(
            [
                {
                    $match: {
                        stock: { $lt: 10 }
                    }
                },
                {
                    $project: {
                        title: "$title",
                        stock: "$stock",
                        category: "$category"
                    }
                },
                {
                    $group: {
                        _id: "$category",
                        products: {
                            $push: {
                                title: "$title",
                                stock: "$stock"
                            }
                        }
                    }
                },
                {
                    $merge: {
                        into: "stock_reports"
                    }
                }
            ]);
        res.status(200).json({ message: "reporte de stock generado", stock });
    } catch (error) {
        res.status(500).json({ message: "error al generar el reporte de stock", error });
    }
}

export async function getProductById(req, res) {
    try {
        const { pid } = req.params;
        const product = await productModel.findById(pid)
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: "error al obtener el producto", error });
    }
}