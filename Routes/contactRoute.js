const express = require("express");
const contactController = require("../Controllers/contactController");

const contactRouter = express.Router();

// save contact message
contactRouter.post("/", contactController.createContact);

// get all contact messages (admin use)
contactRouter.get("/", contactController.getAllContacts);

module.exports = contactRouter;
