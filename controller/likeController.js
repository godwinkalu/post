const {likesTable} = require("../models")

exports.createlikes =async(req,res)=>{
try {
    const {id}= req.params
    const {email} = req.body
    const dislike = await likesTable.findOne({where:{email,postId:id}})
    if(dislike){
        await dislike.destroy()
      return  res.status(200).json({
            message:"You  unliked this post"
        })
    }
        const liked = await likesTable.create({postId:id,email})

     res.status(201).json({message:"likes succesfully created",data:liked})
} catch (error) {
     res.status(500).json(
            {
              message:"Internal Server Error"  ,
              error: error.message
            }
        )   
}
}

exports. calculatelikes = async(req,res)=>{
    try {

        const {postId}= req.params
       const totalLikes =  await  likesTable.count({where:{postId}})
         res.status(200).json({
            message:`${totalLikes} people liked this post `
         })
    } catch (error) {
        res.status(500).json(
            {
              message:"Internal Server Error"  ,
              error: error.message
            }
        )   
    }
}