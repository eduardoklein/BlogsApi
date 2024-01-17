const { Category } = require('../models');

const createCategory = async (req, _res) => {
  const { name } = req.body;
  const result = await Category.create({ name });
  return result;
};

const getAllCategories = async (_req, _res) => {
  const result = await Category.findAll();
  return result;
};

module.exports = {
  createCategory,
  getAllCategories,
};