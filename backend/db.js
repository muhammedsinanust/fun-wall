const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",     // change if needed
  database: "funwall"
});

module.exports = pool.promise();