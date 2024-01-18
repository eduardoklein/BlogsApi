const { BlogPost, User, Category } = require('../models');
const insertIntoPostCategory = require('./postCategory.service');

const createPost = async (req, _res) => {
  const { title, content, categoryIds } = req.body;
  const { userId } = req;
  const date = new Date();
  const result = await BlogPost.create({ 
    title, content, userId, updated: date, published: date });
  await insertIntoPostCategory(categoryIds, result.id);
  return result;
};
const getAllPosts = async (_req, _res) => {
  const allPosts = await BlogPost.findAll({ include: [
    { model: User, as: 'user', attributes: { exclude: ['password'] } },
    { model: Category, as: 'categories', through: { attributes: [] } },
  ] });
  return allPosts;
};
const getPostById = async (req, _res) => {
  const { id } = req.params;
  const result = await BlogPost.findOne({ where: { id },
    include: [
      { model: User, as: 'user', attributes: { exclude: ['password'] } },
      { model: Category, through: { attributes: [] }, as: 'categories' },
    ] });
  if (!result) { return false; }
  return result;
};
const editPost = async (req, _res) => {
  const { title, content } = req.body;
  const { id } = req.params;
  const post = await getPostById(req);
  if (post.userId !== req.userId) { return false; }
  await BlogPost.update({ title, content }, { where: { id } });
  const editedPost = await getPostById(req);
  return editedPost;
};
const deletePost = async (req, res) => {
  const { id } = req.params;
  const post = await getPostById(req);
  if (!post.userId) {
    return res.status(404).json({ message: 'Post does not exist' });
  }
  if (post.userId !== req.userId) {
    return res.status(401).json({ message: 'Unauthorized user' });
  }
  const result = await BlogPost.destroy({ where: { id } });
  if (!result) {
    return res.status(404).json({ message: 'Post does not exist' });
  }
  return true;
};
module.exports = { createPost,
  getAllPosts,
  getPostById,
  editPost,
  deletePost,
};