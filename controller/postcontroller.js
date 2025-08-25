const {postTable} = require("../models")

exports.createPost = async(req,res)=>{
  const data = req.body
  try {
    const newpost = await postTable.create(data)

    return res.status(201).json({
      message:"post successfully created",
      data:newpost,
    })
  } catch (error) {
    res.status(500).json({
      message:"internal server error",
      error: " error.message"
    })
  }
}


exports.update = async (req, res) => {
  try {
    const findpost  = await postTable.findByPk(req.params.id);
    if (!findpost)
      res.status(404).json({
        message: "the post with the above id does not exist",
      });
    const { email,author } = req.body;
    const updateInfo = await findpost.update({ email, author });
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

exports.deleteOnepost = async (req, res) => {
  const { id } = req.params
  try {
    const post= await postTable.findByPk(id)
    if (!post) {
      return res.status(404).json({
        message: 'post not found',
        error: error.message,
      })
    }
    const deleted = await post.destroy()
    return res.status(200).json({
      message: 'post deleted successfully',
      data: deleted,
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Could not delete post',
      error: error.message,
    })
  }
}    



exports.getAllAndLikes = async (req,res)=>{
  try {
    
    const data = await postTable.findAll({include:"total number of likes"})
    res.status(200).json({
      message:"all info retrieved",
      data
    })
  } catch (error) {
    res.status(500).json({
      message:"internal server error",
      error:error.message
    })
  }
}