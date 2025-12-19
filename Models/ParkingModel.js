const mongoose = require("mongoose");

const parkingSchema = new mongoose.Schema(
  {
    slotId: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      enum: ["Town", "Mall", "Airport"],
      required: true,
    },
    status: {
      type: String,
      enum: ["available", "occupied"],
      default: "available",
    },
    vehicleNumber: {
      type: String,
      default: "",
    },
    ownerName: {
      type: String,
      default: "",
    },
    date: {
      type: String,
      default: "",
    },
    entryTime: {
      type: String,
      default: "",
    },
    exitTime: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Parking", parkingSchema);
