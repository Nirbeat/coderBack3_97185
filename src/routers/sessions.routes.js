import { Router, json, urlencoded } from "express";
import passport from "passport";

const router = Router();

router.get("/logout", (req, res, next) => {
    try {
        req.session.destroy();
        res.status(200).redirect("/login");
    } catch (error) {
        next(error);
    }
});

router.use(json(), urlencoded({ extended: true }));

router.post("/register", passport.authenticate("register",
    {
        failureRedirect: "/session-failed",
        successRedirect: "/profile",
        session: true
    })
);

router.post("/login",
    passport.authenticate("login",
        {
            successRedirect: "/profile",
            failureRedirect: "/login-failed",
            session: true
        })
);

router.get("/current",
    passport.authenticate("jwt", { session: false }), async (req, res) => {
        res.send(req.user);
    });

router.get("/github-login", passport.authenticate("github", {
    successRedirect: "/profile",
    failureRedirect: "/login-failed",
    session: true
}));

router.use((error, req, res, next) => {
    res.status(500).json({ error: error.message });
});

export default router;