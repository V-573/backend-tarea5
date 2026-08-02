import fs from "fs/promises";

export class ServicePersistence {
  constructor(filePath) {
    this.path = filePath;
  }

  async readFile() {
    try {
      const data = await fs.readFile(this.path, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      // Si el archivo no existe o está vacío, retornamos un array vacío
      return [];
    }
  }

async writeFile(data){
    await fs.writeFile(this.path, JSON.stringify(data, null,2), 'utf-8');
}


}
