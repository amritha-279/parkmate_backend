const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    slotId: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      enum: ["Town", "Airport", "Mall"],
      required: true,
    },
    ownerName: {
      type: String,
      required: true,
    },
    vehicleNumber: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    entryTime: {
      type: String,
      required: true,
    },
    exitTime: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Booking", bookingSchema);
