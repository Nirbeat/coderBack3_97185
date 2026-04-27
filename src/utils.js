import { fileURLToPath } from "url";
import { dirname } from "path";
import passport from "passport";
import multer from "multer";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const filename = fileURLToPath(import.meta.url);
export const __dirname = dirname(filename);

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, __dirname + "/public/images")
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname)
    }
});

export const uploader = multer({ storage });

export function hashPassword(password) {
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
}

export function validatePassword(password, hashedPassword) {
    return bcrypt.compareSync(password, hashedPassword);
}

export function generateToken(user) {
    return jwt.sign(user, "soyelsecretodeltoken");
}

export function verifyToken(token) {
    return jwt.verify(token, "soyelsecretodeltoken");
}

export function cookieExtractor(req) {
    return req.cookies.jwt;
}

export function passportCall(strategy) {
    return async (req, res, next) => {
        passport.authenticate(strategy, function (error, user, info) {
            // console.log(info)
            // console.log(error)
            // console.log(user)
            if (error) return next(error);
            if (!user) {
                return res.status(400).json({ message: info.message })
            }
            req.user = user;
            next();
        })
            (req, res, next)
    }
}