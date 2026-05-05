import { Router } from "express";
import { addProductToCart, createCart, getCartById } from "../controllers/carts.controllers.js";

const router = Router();

router.get("/:cid", getCartById);

router.post("/", createCart);

router.post("/:cid/product/:pid", addProductToCart);

export default router;