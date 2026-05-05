import CartRepository from "../repository/CartRepository.js";

class CartService {

    async getCartById(cid) {
        return await CartRepository.getCartById(cid);
    }
}

export default new CartService();