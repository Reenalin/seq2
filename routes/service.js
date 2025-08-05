const express = require("express");
const router = express.Router();  

const serviceController = require("../controller/service");  

router.post("/create", serviceController.createService);  

module.exports = router;    