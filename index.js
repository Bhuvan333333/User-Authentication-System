require("dotenv").config()
const express = require("express")
const router = require("./routers/router")
const app = express()

//middleware to parse the incoming data to the json Object
app.use(express.json())
app.use("/user",router)

app.listen(process.env.PORT,()=>{console.log(`Server is Listening on the Port${process.env.PORT}`)}
)


