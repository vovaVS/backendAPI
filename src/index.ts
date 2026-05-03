import express, {response} from 'express';
import cors from  'cors';
import env from 'dotenv';
import {userRouts} from "./routes/users.routes.ts";
env.config();
export const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/users/', userRouts);
app.use(express.urlencoded({ extended: true }));

app.listen(8080, () => {console.log(`✅ Server is running on http://localhost:3000`);});


