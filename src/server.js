const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const cookieParser = require('cookie-parser')
const rateLimit = require('express-rate-limit')
const router = require('./route/router.js')

dotenv.config({ path: '.env' })

const app = express()
app.use(cors({
    origin: process.env.CLIENT_URL, 
    credentials: true, 
}))
app.use(express.json())
app.use(cookieParser())
app.use(process.env.APP_URL, rateLimit({ windowMs: 1 * 60 * 1000, max: 60 }), router)
app.use("/", (req, res) => res.status(404).json({ error: "not found" }))

module.exports = app
