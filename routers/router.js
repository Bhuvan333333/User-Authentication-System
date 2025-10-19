const express = require("express")
const router = express.Router()
const {signup,signin} = require("../controllers/controller")
const home = require("../controllers/home")

router.post("/signup",signup)
router.post("/login",signin)
router.get("/home",home)

module.exports = router