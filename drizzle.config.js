const {defineConfig} = require("drizzle-kit")

export default defineConfig({
    schema:"./schemas/schema.js",
    out:"./drizzle",
    dialect:"postgresql",
    dbCredentials:{
        url:process.env.DATABASE_URL
    }

})

