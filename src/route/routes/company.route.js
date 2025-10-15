const express = require('express')
const multer = require('multer')
const CompanyCtrl = require("../../controllers/company.controller.js")

const upload = multer()
const companyRoute = express.Router()

companyRoute.get("/", CompanyCtrl.getCompanys)
companyRoute.post("/add", upload.none(), CompanyCtrl.addCompany)
companyRoute.route("/:id")
    .get(CompanyCtrl.getCompany) 
    .put(upload.none(), CompanyCtrl.updateCompany)
    .delete(CompanyCtrl.deleteCompany)

module.exports = companyRoute