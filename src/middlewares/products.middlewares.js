import { Types } from "mongoose";

export async function validateObjectIdFormat(req, res, next) {
    if (Types.ObjectId.isValid(req.params.pid)) next();
    else res.status(400).json({ message: "formato id invalido" })
}