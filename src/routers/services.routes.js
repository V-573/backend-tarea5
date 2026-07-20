import { Router } from "express";
import {ServiceManager} from "../managers/ServiceManager.js";
import path from "path";
import { createService, deleteService, getServices, getServicesById, updateService } from "../controllers/services.controller.js";

const router = Router();

// Configuración de la ruta del JSON y su respectiva instancia
const jsonPath = path.resolve("src/data/services.json");
const serviceManager = new ServiceManager(jsonPath);


// Definición de Endpoints (inyectando la instancia del manager)
// El prefijo "/services" se manejará desde el enrutador principal (index.js)
router.get("/", getServices(serviceManager));
router.get("/:id", getServicesById(serviceManager));
router.post("/", createService(serviceManager));
router.put("/:id", updateService(serviceManager));
router.delete("/:id", deleteService(serviceManager));



 export default router;