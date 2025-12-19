const app = require("./index");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config({ path: "./config.env" });

app.use(cors());

mongoose
  .connect(process.env.DB_URL)
  .then(() => {
    console.log("MongoDB connected (Local)");

    app.listen(process.env.PORT_NO, () => {
      console.log(`Server running on port ${process.env.PORT_NO}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed", err);
  });
