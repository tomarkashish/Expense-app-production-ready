require("dotenv").config();

const express = require("express");

const sequelize = require("./config/database");
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();

app.use(express.json());

app.use("/expense", expenseRoutes);

sequelize.sync().then(() => {
  console.log("API KEY:", process.env.GEMINI_API_KEY);

  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
});