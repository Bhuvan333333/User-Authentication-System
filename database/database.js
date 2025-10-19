require("dotenv").config()
const {Pool} = require("pg")
const {drizzle} = require("drizzle-orm/node-postgres")

const pool = new Pool({
    connectionString:process.env.DATABASE_URL
})

module.exports = drizzle(pool)

