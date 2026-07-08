const express = require("express");
const Comment = require("../models/Comment");

const router = express.Router();

// Get comments by post
router.get("/:postId", async (req, res) => {
  const comments = await Comment.find({
    postId: req.params.postId,
  });

  res.json(comments);
});

// Add comment
router.post("/", async (req, res) => {
  const comment = new Comment(req.body);

  await comment.save();

  res.json(comment);
});

module.exports = router;