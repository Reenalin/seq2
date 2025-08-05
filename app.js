const express = require("express");
const app = express();
const sequelize = require("./config/db");

const serviceRoutes = require("./routes/service");
const categoryRoutes = require("./routes/category");

const Service = require("./models/service");
const Category = require("./models/category");

app.use(express.json());

app.use("/service", serviceRoutes);
app.use("/category", categoryRoutes);

sequelize.sync()
  .then(() => {
    console.log("Database synced successfully.");
    app.listen(3000, () => {
      console.log("Server running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.error("Database sync failed:", err);
  });
