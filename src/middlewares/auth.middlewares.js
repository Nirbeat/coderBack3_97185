export function ensureAdmin(req, res, next) {
    if (req.user.role != "admin") {
        res.status(404).send("la pagina buscada no existe");
    } else {
        next();
    }
}

export function ensureSession(req, res, next) {
    if (!req.user) {
        res.status(200).redirect("/login");
    } else {
        next();
    }
}