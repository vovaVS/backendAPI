import { boardRoutes } from "../routes/board.routes";
import { taskRoutes } from "../routes/task.routes";
import { useroutes } from "../routes/userroutes";
import { app } from "../../../../../Users/vovaChernov/Desktop/untitled2/src";
const routes = [
    boardRoutes,
    taskRoutes,
    useroutes,
];
routes.forEach(route => { app.use('/', route); });
