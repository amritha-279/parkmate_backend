const Parking = require("../Models/ParkingModel");


exports.getAllParking = async (req, res) => {
  try {
    const { location } = req.params;

    // If location exists → filter
    const filter = location ? { location } : {};

    const slots = await Parking.find(filter);

    res.status(200).json({
      status: "Success",
      data: slots,
    });
  } catch (err) {
    res.status(500).json({
      status: "Fail",
      message: err.message,
    });
  }
};


exports.bookParking = async (req, res) => {
  try {
    const slot = await Parking.findById(req.params.id);

    if (!slot || slot.status === "occupied") {
      return res.status(400).json({
        status: "Fail",
        message: "Slot not available",
      });
    }

    Object.assign(slot, req.body, { status: "occupied" });
    await slot.save();

    res.status(200).json({
      status: "Success",
      message: "Slot booked successfully",
      data: slot,
    });
  } catch (err) {
    res.status(400).json({
      status: "Fail",
      message: err.message,
    });
  }
};

/* GET ALL RECORDS (BOOKED) */
exports.getAllRecords = async (req, res) => {
  const records = await Parking.find({ status: "occupied" }).sort({
    date: -1,
  });

  res.status(200).json({
    status: "Success",
    total: records.length,
    records,
  });
};
