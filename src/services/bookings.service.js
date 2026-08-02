export class BookingService {
  constructor(bookingRepository, serviceRepository) {
    this.bookingRepository = bookingRepository;
    this.serviceRepository = serviceRepository;
  }




  async getBooking (){
    return await this.bookingRepository.getBooking();
  }


  async getBookingById(id) {
    return await this.bookingRepository.getBookingById(id);
  }

  async createBooking(bookingData) {
    const { clientName, clientEmail, date, time, status, services } =
      bookingData;

    // Validación estricta de campos obligatorios
    if (
      clientName === undefined ||
      clientEmail === undefined ||
      date === undefined ||
      time === undefined ||
      status === undefined
    ) {
      throw new Error(
        "❌ Error: Todos los campos son obligatorios (clientName, clientEmail, date, time, status).",
      );
    }

    return await this.bookingRepository.createBooking(bookingData);
  }

  async addServiceToBooking(bookingId, serviceId) {
    const booking = await this.bookingRepository.getBookingById(bookingId);
    if (!booking) {
      throw new Error("Reserva no encontrada");
    }
    const service = await this.serviceRepository.getServiceById(serviceId);
    if (!service) throw new Error("no esta disponible el servicio");

    // Lógica de acumulación de cantidad de servicio
    if (!booking.services) booking.services = [];

    // Buscamos si el servicio ya está registrado en esta reserva
    const serviceIndex = booking.services.findIndex(
      (s) => s.service === serviceId,
    );

    if (serviceIndex !== -1) {
      // Si ya existe, incrementamos su cantidad
      booking.services[serviceIndex].quantity += 1;
    } else {
      // Si no existe, lo agregamos con cantidad 1
      booking.services.push({
        service: serviceId,
        quantity: 1,
      });
    }

    return await this.bookingRepository.addServiceToBooking(
      bookingId,
      booking,
    );
  }
}
