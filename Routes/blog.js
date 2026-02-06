const express = require('express');
const router = express.Router();

// import Controllers
const {dummyLink,likePost, unlikePost } = require("../controllers/likeController");
const {createComment} = require("../controllers/commentController");
const {createPost,getAllPosts} = require("../controllers/postcontroller");

// create Mapping of routes and controllers

router.get("/dummyroute", dummyLink);
router.post("/comments/create",createComment);
router.post("/posts/create", createPost);
router.get("/posts", getAllPosts);
router.post("/likes/like", likePost);
router.post("/likes/unlike",unlikePost);
// export the router
module.exports = router;