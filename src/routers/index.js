import { Router } from "express";
import servicesRouter from "./services.routes.js";
import bookingsRouter from "./bookings.routes.js";

const mainRouter = Router();

// Aquí asignamos el prefijo de manera global
mainRouter.use("/services", servicesRouter);
mainRouter.use("/bookings", bookingsRouter);

export default mainRouter;