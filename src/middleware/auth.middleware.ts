import {RequestHandler} from "express";
import {verifyToken} from "../utils/jwt.utils.ts";
import UserData from "../intefrace/user.interface.ts";

export const authUserMiddleware: RequestHandler = async  (req, res, next) => {
 const authHeader = req.headers["authorization"];
 const user = verifyToken(authHeader);

 if (!user) {
  return res.status(401).json({ error: "Ошибка авторизации" });
 }
 (req as any).user = user;
 next();
}