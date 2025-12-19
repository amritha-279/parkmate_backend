const express = require("express");
const router = express.Router();
const parkingController = require("../Controllers/parkingController");

// ✅ get all booked records
router.get("/records/all", parkingController.getAllRecords);

// ✅ get slots by location (Town / Airport / Mall)
router.get("/:location", parkingController.getAllParking);

// ✅ book a slot
router.post("/book/:id", parkingController.bookParking);

module.exports = router;
