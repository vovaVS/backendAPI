import express from 'express';
import {authUserMiddleware} from '../middleware/auth.middleware.ts';
import {TaskCreateController, TaskDeleteController, TaskRenderController, TaskUpdateController} from "../controllers/task.controller.ts";

export const taskRoutes = express.Router();

taskRoutes.get("/renderTask", authUserMiddleware, TaskRenderController);
taskRoutes.post("/createTask", authUserMiddleware, TaskCreateController);
taskRoutes.delete("/deleteTask", authUserMiddleware, TaskDeleteController);
taskRoutes.put("/updateTask", authUserMiddleware, TaskUpdateController);