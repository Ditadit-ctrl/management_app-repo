const express = require('express')
const multer = require('multer')
const locationCtrl = require("../../controllers/location.controller.js")

const upload = multer()
const locationRoute = express.Router()

locationRoute.get("/", locationCtrl.getLocations)
locationRoute.post("/add", upload.none(), locationCtrl.addLocation)
locationRoute.route("/:id")
    .get(locationCtrl.getLocation)
    .put(upload.none(), locationCtrl.updateLocation)
    .delete(locationCtrl.deleteLocation)

module.exports = locationRoute