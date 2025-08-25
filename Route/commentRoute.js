const {createComment,getAllComment}= require("../controller/commentcontroller")

const Router = require("express").Router()

Router.post("/comments/:id",createComment)
Router.get("/allcomment", getAllComment)

module.exports = Router