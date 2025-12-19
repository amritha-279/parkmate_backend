const express = require("express");
const router = express.Router();
const parkingController = require("../Controllers/parkingController");


router.get("/records/all", parkingController.getAllRecords);

// location-based parking
router.get("/location/:location", parkingController.getAllParking);

// optional: get all parking (if you want)
router.get("/", parkingController.getAllParking);

router.post("/book/:id", parkingController.bookParking);

module.exports = router;
