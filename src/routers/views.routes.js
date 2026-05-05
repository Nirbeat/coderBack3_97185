import { Router } from "express";
import { productModel } from "../model/productModel.js";
import { ensureAdmin, ensureSession } from "../middlewares/auth.middlewares.js";



const router = Router();

router.use((req, res, next) => {
    console.log(req.user);
    next();
})

router.get("/register", (req, res) => {
    res.render("register", {
        styles: {
            main: "/css/main.css"
        }
    });
});

router.get("/login", (req, res) => {
    // REVISAR LA COMPROBACION DEL USUARIO EN EL FLUJO
    res.render("login", {
        styles: {
            main: "/css/main.css"
        }
    });
});

router.use(ensureSession);

router.get("/products", async (req, res) => {
    try {
        const { page = 1 } = req.query;
        const pagination = await productModel.paginate({}, {
            limit: 10,
            page: page,
            lean: true
        });

        res.status(200).render("products", {
            pagination,
            styles: {
                main: "/css/main.css",
                products: "/css/products.css"
            },
            userData: req.user
        })
    } catch (error) {
        res.status(500).send("Error al obtener los productos");
    }
});

router.get("/create-product",
    ensureAdmin,
    async (req, res) => {
        try {

            res.status(200).render("product-form", {
                styles: {
                    main: "/css/main.css"
                },
                userData: req.user

            });

        } catch (error) {
            res.status(500).send("Error al obtener el formulario");
        }
    });


router.get("/profile", (req, res) => {

    res.render("profile", {
        styles: {
            main: "/css/main.css"
        },
        userData: req.user
    });
});

router.get("/register-failed", async (req, res) => {
    res.render("session-failed", {
        styles: {
            main: "/css/main.css"
        }
    });
});

router.get("/login-failed", async (req, res) => {
    res.render("session-failed", {
        styles: {
            main: "/css/main.css"
        }
    });
});

router.use(async (req, res, next) => {
    res.status(404).render("not-found");
});
export default router;