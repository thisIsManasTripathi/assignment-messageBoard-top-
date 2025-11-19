const { Pool } = require('pg')
require('dotenv').config()

module.exports = new Pool({
  host: "localhost", 
  user: "postgres",
  database: "messagedb",
  password: process.env.passkey,
  port: 1947
})