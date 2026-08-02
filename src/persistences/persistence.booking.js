import fs from "fs/promises";

export class BookingPersistence {
  constructor(bookingJsonPath) {
    this.bookingJsonPath = bookingJsonPath;
  }

  async readFile() {
    try {
      const data = await fs.readFile(this.bookingJsonPath, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      return [];
    }
  }

  async writeFile(data) {
    await fs.writeFile(
      this.bookingJsonPath,
      JSON.stringify(data, null, 2),
      "utf-8",
    );
  }
}
