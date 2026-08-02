export class BookingFsDao {
  constructor(bookingPersistence) {
    this.bookingPersistence = bookingPersistence;
  }


  async getBooking() {
    const bookings = await this.bookingPersistence.readFile();
       return bookings;
  }

  async getBookingById(id) {
    const bookings = await this.bookingPersistence.readFile();
    const booking = bookings.find((s) => s.id === id);
    if (!booking) {
      throw new Error(`La reserva con ID ${id} no existe.`);
    }
    return booking;
  }

  
  async createBooking(bookingData) {
      const bookings = await this.bookingPersistence.readFile();

   const  {clientName,
      clientEmail,
      date,
      time,
      status,
      services} = bookingData

    // Generación de ID auto-incremental elemental
    const nextId =
      bookings.length > 0 ? Math.max(...bookings.map((s) => s.id)) + 1 : 1;

    const newBooking = {
      id: nextId,
      clientName,
      clientEmail,
      date,
      time,
      status,
      services: services || [],
    };

    bookings.push(newBooking);
    await this.bookingPersistence.writeFile(bookings);
    return newBooking;
  }

  async addServiceToBooking(bookingId, newBooking) {
    const bookings = await this.bookingPersistence.readFile();
    const bookingIndex = bookings.findIndex((b) => b.id === bookingId);

    if (bookingIndex === -1) {
      throw new Error(`La reserva con ID ${bookingId} no existe.`);
    }

    bookings[bookingIndex] = newBooking;

    await this.bookingPersistence.writeFile(bookings);
    return newBooking
  }
}
