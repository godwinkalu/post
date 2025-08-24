const {createlikes, calculatelikes} = require("../controller/likeController")

const route = require("express").Router()

route.post("/like/:id",createlikes)
route.get("/likes/:postId",calculatelikes)



module.exports = route