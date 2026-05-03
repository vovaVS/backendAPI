import express from 'express';
import {authUserMiddleware} from '../middleware/auth.middleware.js';
import {
    AuthUserController,
    GetLoginUserController,
    refresh,
    RegisterUserController
} from "../controllers/user.controller.ts";

export const userRouts = express.Router();

userRouts.post("/registerUser", RegisterUserController);
userRouts.post("/authUser", AuthUserController);
userRouts.post("/refresh",  refresh);
userRouts.get("/getLoginUser", authUserMiddleware, GetLoginUserController);
