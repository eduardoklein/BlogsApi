const postService = require('../services/post.service');

const createPost = async (req, res) => {
  const post = await postService.createPost(req, res);
  res.status(201).json(post);
};

const getAllPosts = async (req, res) => {
  const result = await postService.getAllPosts();
  return res.status(200).json(result);
};

const getPostById = async (req, res) => {
  const result = await postService.getPostById(req, res);
  console.log(result);
  return res.status(200).json(result);
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
};
