const express = require("express")
const router = express.Router()
const controller = require("../controllers/controller")

router.get("/", controller.home)
router.get("/food", controller.food)
router.get("/gullfoss", controller.gullfoss)

module.exports = router