const { sequelize } = require("../models");

const connectDatabase = async () => {
  await sequelize.authenticate();
  console.log("Database connected");
};

module.exports = connectDatabase;
