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
  if (!result) {
    return res.status(404).json({ message: 'Post does not exist' });
  }
  return res.status(200).json(result);
};

const editPost = async (req, res) => {
  const { id } = req.params;
  const result = await postService.editPost(req, res, id);
  if (!result) {
    return res.status(401).json({ message: 'Unauthorized user' });
  }
  return res.status(200).json(result);
};

const deletePost = async (req, res) => {
  await postService.deletePost(req, res);
  return res.status(204).end();
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  editPost,
  deletePost,
};
