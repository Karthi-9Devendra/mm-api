const express = require('express');
const cors = require("cors");
const db = require("./config/db");
const routes = require("./routes/index");
require("dotenv").config();

const app = express();

app.use(cors());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*'); 
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

app.use(express.json());
app.use("/", routes);

const port = process.env.PORT || process.env.LOCALHOST_PORT || 9000;

db.authenticate()
  .then(() => {
    console.log("✅ Database connection established successfully.");
    app.listen(port, () => {
      console.log(`🚀 Server is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("❌ Unable to connect to the database:", err);
  });
