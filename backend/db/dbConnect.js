const dns = require("dns");
dns.setServers(["8.8.8.8"]);

require("dotenv").config();
const mongoose = require("mongoose");

function dbConnect() {
  mongoose.connect(process.env.DB_URL)
    .then(() => console.log("Connected to MongoDB Atlas!"))
    .catch((error) => console.log("Unable to connect to MongoDB Atlas!", error));
}

module.exports = dbConnect;