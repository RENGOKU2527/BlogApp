// import model
const Post = require("../models/postModel");
const Comment = require("../models/commentModel");
// buisness Logic 
exports.createComment = async(req,res) => {
    try {
        // fetch data from req body
        const {post, user, body} = req.body;
        
        // Validate required fields
        if (!post || !body) {
            return res.status(400).json({
                success: false,
                error: "Missing required fields",
                message: "Post ID and body are required"
            });
        }

        // Check if post exists
        const existingPost = await Post.findById(post);
        if (!existingPost) {
            return res.status(404).json({
                success: false,
                error: "Post not found",
                message: `Post with ID ${post} does not exist`
            });
        }

        // create a comment object 
        const comment = new Comment({
            post, user, body
        });
        // save the new comment into the database
        const savedComment = await comment.save();

        // find the post by ID, add the new comment to its comments array
        // Here the POST is a collection and we are finding a document inside that collection by ID
        const updatedPost = await Post.findByIdAndUpdate(post, { $push: { comments: savedComment._id } }, { new: true })
                             .populate("comments")    // populate comments array with comment documents
                             .exec(); 
          res.status(200).json({
            success: true,
            post: updatedPost,
          });
    }
    catch(err) {
        console.error("Error creating comment:", err);
        return res.status(500).json({
            success: false,
            error: "Error while creating comment",
            message: err.message
        });
    }
};