import { Router } from "express";
import {ServiceManager} from "../managers/ServiceManager.js";
import path from "path";
import { createService, deleteService, getServices, getServiceById, updateService } from "../controllers/services.controller.js";

const router = Router();

// Configuración de la ruta del JSON y su respectiva instancia
const jsonPath = path.resolve("src/data/services.json");
const serviceManager = new ServiceManager(jsonPath);


// Definición de Endpoints (inyectando la instancia del manager)
// El prefijo "/services" se manejará desde el enrutador principal (index.js)
router.get("/", getServices);
router.get("/:id", getServiceById);
router.post("/", createService);
router.put("/:id", updateService);
router.delete("/:id", deleteService);



 export default router;