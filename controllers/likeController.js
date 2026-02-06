// import models
const Post = require("../models/postModel");
const Like = require("../models/likeModel");
// business Logic 
// Like a post 
exports.likePost = async (req, res) => {
    try {
        const {post, user} = req.body;
        
        // Validate required fields
        if (!post || !user) {
            return res.status(400).json({
                success: false,
                error: "Missing required fields",
                message: "Post ID and user are required"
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

        const like = new Like({
            post,
            user
        });
        const savedLike = await like.save();
        
        // update the post collection basis on this
        const updatedPost = await Post.findByIdAndUpdate(post, { $push: { likes: savedLike._id } }, { new: true })
                             .populate("likes")
                             .populate("comments")
                             .exec();
        
        res.status(200).json({
            success: true,
            post: updatedPost,
        });
    }
    catch(err) {
        console.error("Error liking post:", err);
        res.status(500).json({
            success: false,
            error: "Error while liking post",
            message: err.message
        });
    }
};
// unlike a post 
exports.unlikePost = async (req, res) => {
    try {
        const {post, like} = req.body;
        
        // Validate required fields
        if (!post || !like) {
            return res.status(400).json({
                success: false,
                error: "Missing required fields",
                message: "Post ID and Like ID are required"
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

        // find and delete the like document from like collection
        // we can also find like by id from method findbyIDand delete as Like id is unique
        // but we are using findOneAndDelete here to demonstrate another method 
        // in which we find like to delete by matching the post and like id which is first passed in body
        const deleteLike = await Like.findOneAndDelete({post, _id: like});

        // Check if like was found and deleted
        if (!deleteLike) {
            return res.status(404).json({
                success: false,
                error: "Like not found",
                message: "Like does not exist for this post"
            });
        }

        // update the post collection basis on this
        const updatedPost = await Post.findByIdAndUpdate(post, 
            { $pull: { likes: deleteLike._id } }, 
            { new: true })
            .populate("likes")
            .populate("comments")
            .exec();

        res.status(200).json({
            success: true,
            post: updatedPost,
        });
    }
    catch(err) {
        console.error("Error unliking post:", err);
        res.status(500).json({
            success: false,
            error: "Error while unliking post",
            message: err.message
        });
    }
};

exports.dummyLink = (req, res) => {
    res.send("This is your Dummy Page");
};