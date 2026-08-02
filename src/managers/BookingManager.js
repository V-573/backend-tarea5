import fs from 'fs/promises';

export class BookingManager {
  constructor(filePath) {
    this.path = filePath;
  }

  // Método auxiliar interno para leer el archivo JSON de forma segura
  async _readFile() {
    try {
      const data = await fs.readFile(this.path, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      // Si el archivo no existe o está vacío, retornamos un array vacío
      return [];
    }
  }

  // Método auxiliar interno para escribir en el archivo JSON
  async _writeFile(data) {
    await fs.writeFile(this.path, JSON.stringify(data, null, 2), 'utf-8');
  }


  // obtener reserva por ID
  async getBookingById(id) {
    const bookings = await this._readFile();
    const booking = bookings.find(b => b.id === id);
  
    if (!booking) {
      throw new Error(`La reserva con ID ${id} no existe.`);
    }
    return booking;
  }




  // crear booking
  async createBooking(bookingData) {
    const { clientName, clientEmail, date, time, status, services} = bookingData;

    // Validación estricta de campos obligatorios
    if (clientName=== undefined || clientEmail === undefined || date === undefined || 
        time === undefined || status === undefined ) {
      throw new Error("❌ Error: Todos los campos son obligatorios (clientName, clientEmail, date, time, status).");
    }

    const bookings = await this._readFile();
    
    // Generación de ID auto-incremental elemental
    const nextId = bookings.length > 0 ? Math.max(...bookings.map(s => s.id)) + 1 : 1;
   
    const newBooking = {
      id: nextId,
      clientName,
      clientEmail,
       date,
      time,
      status,
      services: services || []
    };

    bookings.push(newBooking);
    await this._writeFile( bookings );
    return newBooking;
  }



  // Agregar un servicio a una reserva existente
  async addServiceToBooking(bookingId, serviceId) {


    const bookings = await this._readFile();
    const bookingIndex = bookings.findIndex(b => b.id === bookingId);

    if (bookingIndex === -1) {
      throw new Error(`La reserva con ID ${bookingId} no existe.`);
    }

    const booking = bookings[bookingIndex];

    

    // Buscamos si el servicio ya está registrado en esta reserva
    const serviceIndex = booking.services.findIndex(s => s.service === serviceId);

    if (serviceIndex !== -1) {
      // Si ya existe, incrementamos su cantidad
      booking.services[serviceIndex].quantity += 1;
    } else {
      // Si no existe, lo agregamos con cantidad 1
      booking.services.push({
        service: serviceId,
        quantity: 1
      });
    }

    // Actualizamos el registro en nuestra lista y guardamos
    bookings[bookingIndex] = booking;
    await this._writeFile(bookings);

    return booking;
  }
}