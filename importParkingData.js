const mongoose = require("mongoose");
const fs = require("fs");
const dotenv = require("dotenv");
const Parking = require("./Models/ParkingModel");

dotenv.config({ path: "./config.env" });

mongoose.connect(process.env.DB_URL).then(async () => {
  console.log("MongoDB connected");

  const town = JSON.parse(fs.readFileSync("../public/Town.json", "utf-8"));
  const mall = JSON.parse(fs.readFileSync("../public/Mall.json", "utf-8"));
  const airport = JSON.parse(fs.readFileSync("../public/Airport.json", "utf-8"));

  const townData = town.map(s => ({ ...s, location: "Town" }));
  const mallData = mall.map(s => ({ ...s, location: "Mall" }));
  const airportData = airport.map(s => ({ ...s, location: "Airport" }));

  await Parking.insertMany([...townData, ...mallData, ...airportData]);

  console.log("Parking data imported successfully");
  process.exit();
});
