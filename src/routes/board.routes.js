import express from 'express';
import { authUserMiddleware } from '../middleware/auth.middleware';
import { CreateBoardController, DeleteBoardController, RenderBoardController, UpdateBoardController } from "../controllers/board.controller";
export const boardRoutes = express.Router();
boardRoutes.get("/renderBoard", authUserMiddleware, RenderBoardController);
boardRoutes.post("/createBoard", authUserMiddleware, CreateBoardController);
boardRoutes.delete("/deleteBoard/:id", authUserMiddleware, DeleteBoardController);
boardRoutes.put("/updateBoard", authUserMiddleware, UpdateBoardController);
