const express = require("express");
const cors = require("cors");

const parkingRouter = require("./Routes/parkingRoute");
const authRoute = require("./Routes/authRoute");
const bookingRoute = require("./Routes/bookingRoute"); 
const contactRoute = require("./Routes/contactRoute"); 

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/parking", parkingRouter);
app.use("/api/v1/users", authRoute);
app.use("/api/v1/bookings", bookingRoute); 
app.use("/api/v1/contacts", contactRoute);

module.exports = app;
