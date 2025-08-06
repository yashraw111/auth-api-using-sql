const Router = require("express").Router()
const AuthController = require("../controller/auth.controller")

Router.post("/register",AuthController.register)
Router.post("/login",AuthController.login)

module.exports= Router  