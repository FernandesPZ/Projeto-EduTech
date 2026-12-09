const mysql = require("mysql2/promisse");
require("dotenv").config();

const db = mysql.createPoll({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {rejectUnalthorized:false},
    WailtForConnections: true,
    connectionLimit:10

});

module.exports = db;