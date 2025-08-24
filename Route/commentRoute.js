const {createComment}= require("../controller/commentcontroller")

const Router = require("express").Router()

Router.post("/comments/:id",createComment)

module.exports = Router