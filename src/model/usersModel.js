import { Schema, model } from "mongoose";
import { hashPassword } from "../utils.js";

const userSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Formato de email invalido"]
    },
    password: {
        type: String,
        required: true,
        validate: {
            validator: (value) => value.length > 10,
            message: "la contraseña debe tener al menos 10 caracteres"
        }
    },
    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user",
        required: true
    }
    // AGREGAR ROL
});

userSchema.pre("save", function () {
    this.password = hashPassword(this.password);
});

export const userModel = model("user", userSchema);