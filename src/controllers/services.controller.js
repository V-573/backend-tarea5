// No necesitamos importar Router ni managers aquí. 
// El controlador solo se preocupa de procesar req y res usando el manager inyectado.

import path from 'path';
import { ServicePersistence } from '../persistences/persistence.service.js';
import { ServiceFsDao } from '../dao/fileSystem/services.fs.dao.js';
import { ServiceRepository } from '../repositories/services.repository.js';
import { ServicesService } from '../services/services.service.js';

const jsonPath = path.resolve("src/data/services.json");
const servicePersistence = new ServicePersistence(jsonPath);
const serviceDao = new ServiceFsDao (servicePersistence);
const serviceRepository = new ServiceRepository(serviceDao);
const servicesService = new ServicesService(serviceRepository);



// 1. Obtener servicios (con soporte para filtros)
export const getServices = async (req, res) => {
  try {
    const { name, available, category } = req.query;

    if (name) {
      
      const data = await servicesService.getServicesByName(name);
      return res.status(200).json({ success: true, data });
    }
    
    if (available !== undefined) {
      
      const data = await servicesService.getServicesByAvailable(available);
      return res.status(200).json({ success: true, data });
    } 

    if (category) {
    
      const data = await servicesService.getServicesByCategory(category);
      return res.status(200).json({
        success: true,
        message: "Resultados de las categorías encontradas", 
        data
      });
    }

    const data = await servicesService.getServices();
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
export const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await servicesService.getServiceById(parseInt(id));
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message || `El ID no existe` });
  }
};

// 3. Crear un nuevo servicio
export const createService =  async (req, res) => {
  try {
    const data = await servicesService.addService(req.body);
    return res.status(201).json({ success: true, message: "Registro adicionado con éxito", data });
  } catch (error) {
    return res.status(400).json({ success: false, message: error.message || "Se deben enviar datos completos" });
  }
};

// 4. Actualizar un servicio
export const updateService =  async (req, res) => {
  try {
    const { id } = req.params;
    const data = await servicesService.updateService(parseInt(id), req.body);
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
export const deleteService =  async (req, res) => {
  try {
    const { id } = req.params;
    const data = await servicesService.deleteService(parseInt(id));
    return res.status(200).json({ success: true, message: "Dato eliminado con éxito", data });
  } catch (error) {
    return res.status(404).json({ success: false, message: error.message || "El dato no pudo ser eliminado" });
  }
};