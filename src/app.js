import express from 'express';
import { env } from './config/env.config.js';
import mainRouter from "./routers/index.js"

const app = express();

app.use(express.json());




// Conectamos todas nuestras rutas bajo el prefijo "/api"
app.use('/api', mainRouter);





export default app;

