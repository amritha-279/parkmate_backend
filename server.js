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

    const PORT = process.env.PORT || 9000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

  })
  .catch((err) => {
    console.error("MongoDB connection failed", err);
  });
