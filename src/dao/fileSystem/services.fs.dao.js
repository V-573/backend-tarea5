export class ServiceFsDao {
  constructor(persistence) {
    this.persistence = persistence;
  }

  async getServicesByName(name) {
    const services = await this.persistence.readFile();
    // Filtramos todos los servicios que CONTENGAN esa parte del nombre
    const filteredServices = services.filter((s) =>
      s.name.toLowerCase().includes(name),
    );

    // En las búsquedas por filtro, es mejor retornar una lista vacía si no hay resultados,
    // pero si prefieres manejar el error, puedes dejar la validación:
    if (filteredServices.length === 0) {
      throw new Error(`No se encontraron servicios que coincidan con: ${name}`);
    }

    return filteredServices;
  }

  async getServicesByAvailable(availableStatus) {
    const services = await this.persistence.readFile();

    const filteredAvailable = services.filter(
      (s) => s.available === availableStatus,
    );
    if (filteredAvailable.length === 0) {
      throw new Error("no se encontraron servicios disponibles");
    }
    return filteredAvailable;
  }

  async getServicesByCategory(category) {
    const services = await this.persistence.readFile();

    const filteredCategory = services.filter((s) => {
      if (!s.category) return false;

      const serviceCategories = s.category.toLowerCase();
      return serviceCategories.includes(category);
    });

    return filteredCategory;
  }

  async getServices() {
    return await this.persistence.readFile();
  }

  async getServiceById(id) {
    const services = await this.persistence.readFile();
    const service = services.find((s) => s.id === id);

    if (!service) {
      throw new Error(`El servicio con ID ${id} no existe.`);
    }
    return service;
  }

async addService(serviceData){
    const services = await this.persistence.readFile();
      // Generación de ID auto-incremental elemental
    const nextId = services.length > 0 ? Math.max(...services.map(s => s.id)) + 1 : 1;
      const { name, description, duration, price, category, available } = serviceData;
   const newService = {
      id: nextId,
      name,
      description,
      duration,
      price,
      category,
      available
    };

     services.push(newService);

     await this.persistence.writeFile(services);
     return newService;




}


async updateData(id, updatedData){

const services = await this.persistence.readFile();
const index = services.findIndex(s=> s.id === id);

if(index === -1){
    throw new Error(`No se puede actualizar. El servicio con ID ${id} no existe.`);
   }


    // Conservamos el ID original y reemplazamos/mezclamos las propiedades actualizadas
    services[index] = { ...services[index], ...updatedData, id };
    
    await this.persistence.writeFile(services);
    return services[index];

}



async deleteService(id){

const services = await this.persistence.readFile();
const index = services.findIndex(s=>s.id===id);

 if (index === -1) {
      throw new Error(`No se puede eliminar. El servicio con ID ${id} no existe.`);
    }

    const deleteService = services.splice(index, 1)[0];
    await this.persistence.writeFile(services)
    return deleteService;
}






}
