const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
const { env } = require("process");

function dbConnect() {
    mongoose.connect(process.env.DB_URL)
    .then(() => {
    console.log("Connection Established");
    })
    .catch((err) => {
    console.log("connection Error",err);
    });
}

module.exports = dbConnect;
