const { Sequelize } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize({
  dialect: "mysql",
  host: process.env.HOST,
  database: process.env.DATABASE,
  username: process.env.DATABASE_USER,
  password: process.env.PASSWORD,
  logging: false,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

module.exports = sequelize;