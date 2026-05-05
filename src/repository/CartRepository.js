// import CartManager from "../dao/fileSystem/CartManager.js";//desarrollo
// // import CartManager from "../dao/mongo/CartManager.js";//produccion

class CartRepository {

    constructor(dao) {
        this.dao = dao;
    }

    async getCartById(cid) {
        return await this.dao.getCartById(cid);
    }
}

const [mode] = process.argv.slice(2)

let manager;

if (mode == "produccion") {

    manager = (await (import("../dao/mongo/CartManager.js"))).default
}

if (mode == "desarrollo") {
    manager = (await (import("../dao/fileSystem/CartManager.js"))).default

}

export default new CartRepository(manager);