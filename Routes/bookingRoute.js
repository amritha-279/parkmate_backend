const express = require("express");
const bookingController = require("../Controllers/bookingController");

const bookingRouter = express.Router();

// create a booking record
bookingRouter.post("/", bookingController.createBooking);

// get all booking records
bookingRouter.get("/", bookingController.getAllBookings);

// get bookings by location (Town / Airport / Mall)
bookingRouter.get("/:location", bookingController.getBookingsByLocation);

module.exports = bookingRouter;
