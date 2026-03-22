const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "expense1_db",
  "root",
  "112003",
  {
    dialect: "mysql",
    host: "localhost"
  }
);

module.exports = sequelize;