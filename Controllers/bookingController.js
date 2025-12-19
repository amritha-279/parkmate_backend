const Booking = require("../Models/BookingModel");

/* Create a booking record */
exports.createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);

    res.status(201).json({
      status: "Success",
      data: booking,
    });
  } catch (err) {
    res.status(400).json({
      status: "Fail",
      message: err.message,
    });
  }
};

/* Get all booking records (for Records page) */
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({
      date: -1,
      entryTime: -1,
    });

    res.status(200).json({
      status: "Success",
      total: bookings.length,
      bookings,
    });
  } catch (err) {
    res.status(500).json({
      status: "Fail",
      message: err.message,
    });
  }
};

/* Get bookings by location (Town / Airport / Mall) */
exports.getBookingsByLocation = async (req, res) => {
  try {
    const bookings = await Booking.find({
      location: req.params.location,
    }).sort({ date: -1, entryTime: -1 });

    res.status(200).json({
      status: "Success",
      bookings,
    });
  } catch (err) {
    res.status(500).json({
      status: "Fail",
      message: err.message,
    });
  }
};
