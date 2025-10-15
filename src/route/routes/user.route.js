const express = require('express')
const multer = require('multer')
const userCtrl = require("../../controllers/user.controller.js")
const { adminOnly } = require("../../middleware/auth.middleware.js")

const upload = multer()
const userRoute = express.Router()


userRoute.get("/", adminOnly, userCtrl.getUsers)
userRoute.post("/add", adminOnly, upload.none(), userCtrl.addUser)
userRoute.route("/:id")
    .get(userCtrl.getUser)
    .put(upload.none(), userCtrl.updateUser)
    .delete(adminOnly, userCtrl.deleteUser)
userRoute.get("/:id/qrcode", userCtrl.downloadQRCode)
userRoute.post("/qrcodes",adminOnly, userCtrl.downloadQRCodes)

module.exports = userRoute