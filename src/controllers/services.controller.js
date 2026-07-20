// No necesitamos importar Router ni managers aquí. 
// El controlador solo se preocupa de procesar req y res usando el manager inyectado.

// 1. Obtener servicios (con soporte para filtros)
export const getServices = (manager) => async (req, res) => {
  try {
    const { name, available, category } = req.query;

    if (name) {
      const cleanName = name.replace(/['"]+/g, ''); 
      const data = await manager.getServicesByName(cleanName);
      return res.status(200).json({ success: true, data });
    }
    
    if (available !== undefined) {
      const availableBool = available === 'true';
      const data = await manager.getServicesByAvailable(availableBool);
      return res.status(200).json({ success: true, data });
    } 

    if (category) {
      const cleanCategory = category.replace(/['"]+/g, ''); 
      const data = await manager.getServicesByCategory(cleanCategory);
      return res.status(200).json({
        success: true,
        message: "Resultados de las categorías encontradas", 
        data
      });
    }

    const data = await manager.getServices();
    return res.status(200).json({ success: true, message: "Todos los servicios", data });

  } catch (error) {
    console.error("Error en getServices:", error.message);
    return res.status(404).json({
      success: false, 
      message: error.message || "Error al obtener datos"
    });
  }
};

// 2. Obtener un servicio específico por ID
export const getServicesById = (manager) => async (req, res) => {
  try {
    const { id } = req.params;
    const data = await manager.getServiceById(parseInt(id));
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message || `El ID no existe` });
  }
};

// 3. Crear un nuevo servicio
export const createService = (manager) => async (req, res) => {
  try {
    const data = await manager.addService(req.body);
    return res.status(201).json({ success: true, message: "Registro adicionado con éxito", data });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message || "Se deben enviar datos completos" });
  }
};

// 4. Actualizar un servicio
export const updateService = (manager) => async (req, res) => {
  try {
    const { id } = req.params;
    const data = await manager.updateService(parseInt(id), req.body);
    return res.status(200).json({
      success: true,
      message: 'Dato actualizado con éxito',
      data
    });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message || "Error al actualizar" });
  }
};

// 5. Eliminar un servicio
export const deleteService = (manager) => async (req, res) => {
  try {
    const { id } = req.params;
    const data = await manager.deleteService(parseInt(id));
    return res.status(200).json({ success: true, message: "Dato eliminado con éxito", data });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message || "El dato no pudo ser eliminado" });
  }
};