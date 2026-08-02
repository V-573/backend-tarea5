export class ServicesService {
  constructor(repository) {
    this.repository = repository;
  }

  async getServicesByName(name) {
    const cleanName = name.replace(/['"]+/g, "");
    // Convertimos el parámetro de búsqueda a minúsculas
    const queryName = cleanName.toLowerCase();

    return await this.repository.getServicesByName(queryName);
  }

  async getServicesByAvailable(available) {
    const availableBool = available === "true";
    return await this.repository.getServicesByAvailable(availableBool);
  }

  async getServicesByCategory(category) {
    const cleanCategory = category.replace(/['"]+/g, "");

    // Convertimos el parámetro de búsqueda a minúsculas
    const queryCategory = cleanCategory.trim().toLowerCase();

    return await this.repository.getServicesByCategory(queryCategory);
  }


async getServices(){
    return await this.repository.getServices()
}

async getServiceById(id){
return await this.repository.getServiceById(id);

}

async addService(serviceData){

 const { name, description, duration, price, category, available } = serviceData;

    // Validación estricta de campos obligatorios
    if (name === undefined || description === undefined || duration === undefined || 
        price === undefined || category === undefined || available === undefined) {
      throw new Error("❌ Error: Todos los campos son obligatorios (name, description, duration, price, category, available).");
    }

    return await this.repository.addService(serviceData);
}


async updateService(id, updateData){

return await this.repository.updateData(id, updateData);

}

async deleteService(id){

return await this.repository.deleteService(id);

}




}
