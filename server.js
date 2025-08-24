const express = require("express")
const app = express()
const port = 6677

app.use(express.json());
const postRouter = require("./Route/postRoute")
const likeRoute = require("./Route/likeRoute")
const commentRouter = require("./Route/commentRoute")
app.use(postRouter)
app.use(likeRoute)
app.use(commentRouter)

app.listen(port, ()=>{
  console.log(`My server running on port ${port}`)
})