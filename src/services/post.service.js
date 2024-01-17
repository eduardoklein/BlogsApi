const { BlogPost } = require('../models');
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
  console.log(BlogPost);
  const result = await BlogPost.findAll();
  return result;
};

module.exports = {
  createPost,
  getAllPosts,
};