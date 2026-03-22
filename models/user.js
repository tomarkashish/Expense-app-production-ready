const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("user", {
  name: DataTypes.STRING,
  totalExpense: {
    type: DataTypes.FLOAT,
    defaultValue: 0
  }
});

module.exports = User;