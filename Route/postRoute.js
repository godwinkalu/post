const { Router } = require("express")
const { createPost,update, getAllAndLikes,} = require("../controller/postcontroller")

const route= require("express").Router()

route.post('/post',createPost)
route.put("/postupdate/:id",update)
route.get("/allpost",getAllAndLikes)






module.exports = route