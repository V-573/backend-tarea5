
// exportamos las funciones controladoras directamente
export const getBookingById = (bookingManager) => async (req, res) => {
  try {
    const { bid } = req.params;
    const data = await bookingManager.getBookingById(parseInt(bid));
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(404).json({ success: false, message: error.message });
  }
};

export const createBooking = (bookingManager) => async (req, res) => {
  try {
    const data = await bookingManager.createBooking(req.body);
    res.status(201).json({ success: true, message: "Reserva adicionada con éxito", data });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const addServiceToBooking = (bookingManager, serviceManager) => async (req, res) => {
  try {
    const { bid, sid } = req.params;
    const bookingId = parseInt(bid);
    const serviceId = parseInt(sid);

    // 1. Validar primero que el servicio realmente exista usando el ServiceManager
    await serviceManager.getServiceById(serviceId);

    // 2. Si existe, procedemos a agregarlo a la reserva
    const data = await bookingManager.addServiceToBooking(bookingId, serviceId);

    res.status(200).json({
      success: true,
      message: 'Servicio agregado a la reserva con éxito',
      data: data
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};