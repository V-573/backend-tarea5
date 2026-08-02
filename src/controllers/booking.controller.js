import path from "path";

//1. Clases importadas en PascalCase - expresan qué son, no la instancia.
import { BookingPersistence } from "../persistences/persistence.booking.js";
import { BookingFsDao } from "../dao/fileSystem/bookings.fs.dao.js";
import { BookingRepository } from "../repositories/bookings.repository.js";
import { BookingService } from "../services/bookings.service.js";

import { ServicePersistence } from "../persistences/persistence.service.js";
import { ServiceFsDao } from "../dao/fileSystem/services.fs.dao.js";
import { ServiceRepository } from "../repositories/services.repository.js";
import { ServicesService } from "../services/services.service.js";

const bookingJsonPath = path.resolve("src/data/bookings.json");

//instansacion service

const jsonPath = path.resolve("src/data/services.json");
const servicePersistence = new ServicePersistence(jsonPath);
const serviceDao = new ServiceFsDao(servicePersistence);
const serviceRepository = new ServiceRepository(serviceDao);
const servicesService = new ServicesService(serviceRepository);

// instansacion booking

const bookingPersistence = new BookingPersistence(bookingJsonPath);
const bookingDao = new BookingFsDao(bookingPersistence);
const bookingRepository = new BookingRepository(bookingDao);
const bookingService = new BookingService(bookingRepository, serviceRepository);

// exportamos las funciones controladoras directamente


export const getBooking = async (req, res)=>{
  try {
    const bookings = await bookingService.getBooking();
    res.status(200).json({success: true, message: "todas las reservas", data: bookings})
  } catch (error) {
    res.status(404).json({ success: false, message: error.message }); 
  }
}



export const getBookingById = async (req, res) => {
  try {
    const { bid } = req.params;
    const data = await bookingService.getBookingById(parseInt(bid));
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};

export const createBooking = async (req, res) => {
  try {
    const data = await bookingService.createBooking(req.body);
    res
      .status(201)
      .json({ success: true, message: "Reserva adicionada con éxito", data });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const addServiceToBooking = async (req, res) => {
  try {
    const { bid, sid } = req.params;
    const bookingId = parseInt(bid);
    const serviceId = parseInt(sid);

    // 2. Si existe, procedemos a agregarlo a la reserva
    const data = await bookingService.addServiceToBooking(bookingId, serviceId);

    res.status(200).json({
      success: true,
      message: "Servicio agregado a la reserva con éxito",
      data: data,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
