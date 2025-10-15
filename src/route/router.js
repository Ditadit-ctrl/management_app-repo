const express = require('express')
const userRoute = require('./routes/user.route.js')
const locationRoute = require('./routes/location.route.js')
const companyRoute = require('./routes/company.route.js')
const authRoute = require('./routes/auth.route.js')
const { authenticate, adminOnly, superAdmin } = require('../middleware/auth.middleware.js')

const router = express.Router()

router.use("/companys", authenticate, adminOnly, superAdmin, companyRoute)
router.use("/users", authenticate, userRoute)
router.use("/locations", authenticate, adminOnly, locationRoute)
router.use("/", authRoute)

module.exports = router