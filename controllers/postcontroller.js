const Post = require("../models/postModel");

exports.createPost = async (req, res) => {
    try {
        // data fetched from req body
        const {title, body, user} = req.body;
        
        // Validate required fields
        if (!body) {
            return res.status(400).json({
                success: false,
                error: "Missing required field",
                message: "Body is required"
            });
        }

        // create post object
        const post = new Post({
            title,
            body,
            user
        });
        
        // save the post into database
        const savedPost = await post.save();
        
        res.status(201).json({
            success: true,
            post: savedPost,
        });
    }
    catch(err) {
        console.error("Error creating post:", err);
        res.status(500).json({
            success: false,
            error: "Error while creating post",
            message: err.message
        });
    }
};

// to fetch all posts with comments and Likes
exports.getAllPosts = async (req, res) => {
    try {
        // we are fetching all posts from the Post collection and 
        // populating the comments and likes fields with their respective documents 
        // not just their IDs using mongoose populate method
        // find() method will return us all documents from the Post collection
        // populate () here will replace each ObjectId of comments and likes with the actual 
        // documents from the comment and like collections!!
        const posts = await Post.find().populate("comments").populate("likes").exec();
        res.status(200).json({
            success: true,
            posts,
        });
    }
    catch(err) {
        console.error("Error fetching posts:", err);
        res.status(500).json({
            success: false,
            error: "Error while fetching posts",
            message: err.message
        });
    }
};