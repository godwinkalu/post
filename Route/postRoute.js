const { createPost,update } = require("../controller/postcontroller")

const route= require("express").Router()

route.post('/post',createPost)
route.put("/postupdate/:id",update)





module.exports = route