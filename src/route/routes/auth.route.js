const express = require('express')
const authCtrl = require("../../controllers/auth.controller.js")
const { authenticate } = require('../../middleware/auth.middleware.js')

const authRoute = express.Router()

authRoute.post("/login", authCtrl.login)
authRoute.post("/getwaotp", authCtrl.getOtpViaWa)
authRoute.post("/getmailotp", authCtrl.getOtpViaEmail)
authRoute.post("/verifyotp", authCtrl.verifyOtp)
authRoute.get("/profile", authenticate, authCtrl.profill)
authRoute.delete("/logout", authCtrl.logout)

module.exports = authRoute