const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Expense = sequelize.define("expense", {
  amount: DataTypes.FLOAT,
  description: DataTypes.STRING,
  category: DataTypes.STRING
});

module.exports = Expense;