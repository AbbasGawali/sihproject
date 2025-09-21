const Post = require('../models/Post');

// Note: AI moderation is expected to be handled at the frontend or via middleware calling an external API.
// Here we provide simple create/get endpoints.

exports.createPost = async (req, res) => {
  try {
    const {userId, content, anonymous=true} = req.body;
    const p = await Post.create({user:userId, content, anonymous});
    res.json(p);
  } catch(err){ res.status(500).json({error:err.message}); }
};

exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({createdAt:-1}).limit(100);
    res.json(posts);
  } catch(err){ res.status(500).json({error:err.message}); }
};
