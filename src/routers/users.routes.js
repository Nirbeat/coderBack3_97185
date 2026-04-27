import { Router, json } from "express";
import { userModel } from "../model/usersModel.js";

const router = Router();

router.use(json());

// HACER LOS ENDPOINTS PARA QUE EL ADMIN MANEJE LOS USUARIOS
router.post("/", async (req, res) => {

    try {
        const newUser = await userModel.create(req.body);
        res.status(201).json({ message: "Usuario creado con éxito", newUser });
    } catch (error) {
        res.status(500).json({ error: error });
    }
});

export default router;