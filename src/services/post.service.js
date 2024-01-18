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

const getPostById = async (req, res) => {
  const { id } = req.params;
  const result = await BlogPost.findOne({ where: { id },
    include: [
      { model: User, as: 'user', attributes: { exclude: ['password'] } },
      { model: Category, through: { attributes: [] }, as: 'categories' },
    ] });
  if (!result) {
    return res.status(404).json({ message: 'Post does not exist' });
  }
  return result;
};

const editPost = async (req, _res) => {
  const { title, content } = req.body;
  const { id } = req.params;
  const post = await getPostById(req);
  if (post.userId !== req.userId) {
    return false;
  }
  await BlogPost.update({ title, content }, { where: { id } });
  const editedPost = await getPostById(req);
  return editedPost;
};

module.exports = {
  createPost,
  getAllPosts,
  getPostById,
  editPost,
};