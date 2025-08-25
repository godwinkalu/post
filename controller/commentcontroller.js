const{commentTable}= require("../models")

exports.createComment = async (req,res)=>{
  const {email,comments} = req.body
  const {postId} = req.params
  
  try {
    const newcomment =  await commentTable.create({postId,email,comments})

    res.status(201).json({
      message: "comment successfully created",
      data:newcomment
    })
  } catch (error) {
    res.status(500).json({
      message:"Error creating comment",
      error:error.message
    })
  }
}

exports.update = async (req, res) => {
  try {
    const findcomment = await commentTable.findByPk(req.params.id);
    if (!findcomment)
      res.status(404).json({
        message: "comment with the above id does not exist",
      });
    const { email, comments } = req.body;
    const updateInfo = await findcomment.update({ email, comments});
    res.status(200).json({
      message: "Update successful",
      data: updateInfo,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};

exports.deleteOneStudent = async (req, res) => {
  const { id } = req.params
  try {
    const commentId = await  commentTable.findByPk(id)
    if (!commentId) {
      return res.status(404).json({
        message: 'student not found',
        error: error.message,
      })
    }

    const deleted = await commentId.destroy()
    return res.status(200).json({
      message: 'comment deleted successfully',
      data: deleted,
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Could not delete comment',
      error: error.message,
    })
  }
} 

exports.getAllComment = async(req,res)=>{
try {
  
const data = await commentTable.findAll({include:"all comment"})
return res.status(200).json({
  message:"all comment retrive",
  data:data
})
} catch (error) {
  res.status(500).json({
    message:"internal server error",
    error:error.message
  })
}


}
