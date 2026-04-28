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

router.param("email", (req, res, next, email) => {
    if (/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
        next();
    } else {
        res.status(400).json({ message: "el formato de mail no es valido" })
    }
})


router.get("/:email", async (req, res, next) => {
    console.log("aca se obtiene el email")
});

router.put("/:email", async (req, res, next) => {
    console.log("aca se actualiza el email")
});

router.delete("/:email", async (req, res, next) => {
    console.log("aca se borra el email")
});
export default router;