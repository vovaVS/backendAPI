import express from 'express';
import {authUserMiddleware} from '../middleware/auth.middleware.js';
import {AuthUserController, LoginUserController, RegisterUserController} from "../controllers/user.controller.ts";

export const userRouts = express.Router();

userRouts.post("/registerUser", RegisterUserController);
userRouts.delete("/deleteUser", LoginUserController);