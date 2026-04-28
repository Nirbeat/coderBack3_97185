import passport from "passport";
import { validatePassword, cookieExtractor } from "../utils.js";
import { userModel } from "../model/usersModel.js";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as GithubStrategy } from "passport-github2";
import { Strategy as JWTStrategy, ExtractJwt } from "passport-jwt";


const localConfig = {
    passReqToCallback: true,
    usernameField: "email",
    passwordField: "password",
    session: true
}

async function localRegisterCallback(req, username, password, done) {
    try {
        const user = req.body;
        const userExists = await userModel.findOne({ email: username });
        console.log(userExists)
        if (userExists == null) {
            const newUser = await userModel.create(user);
            return done(null, newUser);
        } else {
            console.log("usuario ya existente")
            return done(null, false);
        }
    } catch (error) {
        return done(error, false)
    }
}

async function localLoginCallback(req, username, password, done) {
    try {
        const user = await userModel.findOne({ email: username });
        if (user == null) {
            return done(null, false)
        }
        else {
            if (validatePassword(password, user.password)) {
                return done(null, user)
            } else {
                throw new Error("credenciales invalidas");
            }
        }
    } catch (error) {
        return done(error, false);
    }
}

export function initializePassport() {

    passport.use("register", new LocalStrategy(localConfig, localRegisterCallback));
    passport.use("login", new LocalStrategy(localConfig, localLoginCallback));

    passport.use("github", new GithubStrategy(
        {
            clientID: "Ov23liXn2YtWjulP0FyC",
            clientSecret: "e8aea96abe5b0eb869f8353f4535d3b27036e1e2",
            callbackURL: "http://localhost:3000/api/sessions/github-login"
        },
        async (accesToken, refreshToken, profile, done) => {
            const { _json: userData } = profile;
            if (userData.email == null) {
                userData.email = userData.id + "@github.com";
                const user = await userModel.findOne({ email: userData.email });
                if (user) {
                    return done(null, user);
                } else {
                    const user = await userModel.create({
                        name: userData.login,
                        email: userData.email,
                        password: "01234567890"
                    });
                    return done(null, user);
                }
            }
        }
    ));

    passport.use("jwt", new JWTStrategy({
        jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
        secretOrKey: "soyelsecretodeltoken"
    },
        async (payload, done) => {
            try {
                return done(null, payload);
            } catch (error) {
                return done(error, false);
            }
        }
    ));

    // solo cuando se utiliza sesiones
    passport.serializeUser((user, done) => {
        done(null, user._id);
    });
    passport.deserializeUser(async (id, done) => {
        let user = await userModel.findById(id);
        user = {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
        done(null, user);
    });
}