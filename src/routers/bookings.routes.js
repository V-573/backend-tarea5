import { Router } from "express";
import { BookingManager } from "../managers/BookingManager.js";
import { ServiceManager } from "../managers/ServiceManager.js";
import { createBooking, getBookingById, addServiceToBooking } from "../controllers/booking.controller.js";
import path from "path";

const router = Router();

// Rutas de archivos JSON
const bookingJsonPath = path.resolve("src/data/bookings.json");
const serviceJsonPath = path.resolve("src/data/services.json");

// Instancias de los Managers
const bookingManager = new BookingManager(bookingJsonPath);
const serviceManager = new ServiceManager(serviceJsonPath);

// Configuración de rutas (inyectamos los managers correspondientes)
router.post("/", createBooking(bookingManager));

router.get("/:bid", getBookingById(bookingManager));

router.post("/:bid/services/:sid", addServiceToBooking(bookingManager, serviceManager));

export default router;