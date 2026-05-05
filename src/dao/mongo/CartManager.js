import { cartModel } from "../../model/cartModel.js";

class CartManager {

    async createCart() {
        return await cartModel.create({});
    }

    async getCartById(cid) {
        return await cartModel.findOne({ _id: cid });
    }

    async addProductToCart(cid, pid) {
        const { productModel } = (await import("../../model/productModel.js"));
        const product = await productModel.findById(pid);
        if (!product) return res.status(404).json({ message: "producto no encontrado" });
        let cart = await cartModel.findOneAndUpdate(
            { _id: cid, "products.product": pid },
            { $inc: { "products.$.quantity": 1 } },
            { new: true }
        );
    }

}

export default new CartManager();