import express from "express";
import { __dirname } from "./utils.js";
import cookieParser from "cookie-parser";
import handlebars from "express-handlebars";
import session from "express-session";
import MongoStore from "connect-mongo";
import productsRouter from "./routers/products.routes.js";
import cartsRouter from "./routers/carts.routes.js";
import usersRouter from "./routers/users.routes.js";
import viewsRouter from "./routers/views.routes.js";
import sessionsRouter from "./routers/sessions.routes.js";
import { Server } from "socket.io";
import mongoose from "mongoose";
import { initializePassport } from "./config/passport.js";
import passport from "passport";

const app = express();

const httpServer = app.listen(3000, () => {
    console.log("server escuchando en 3000");
    mongoose.connect("mongodb://localhost:27017/86235")
        .then(() => console.log("conectado a DB"));
});

const socketServer = new Server(httpServer);
socketServer.on("connection", (socket) => { });

app.set("socketServer", socketServer);
app.engine("handlebars", handlebars.engine({
    helpers: {
        isAdmin: (role) => role == "admin"
    },
    partialsDir: __dirname + "/views/partials"
}));
app.set("view engine", "handlebars");
app.set("views", __dirname + "/views");

app.use(express.static(__dirname + "/public"));

app.use(cookieParser("soyelsecretodelacookie"));

app.use(session({
    secret: "soyelsecretodelasesion",
    cookie: {
        httpOnly: true,
        maxAge: 120000,
        signed: true
    },
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: "mongodb://localhost:27017/86235",
        ttl: 120,
        autoRemove: true,
        autoRemoveInterval: 60
    })
}));

// PASSPORT
initializePassport();
app.use(passport.session());
app.use(passport.initialize());

app.use("/api/carts", cartsRouter);
app.use("/api/products", productsRouter);
app.use("/api/users", usersRouter);
app.use("/api/sessions", sessionsRouter);

app.use("/", viewsRouter);