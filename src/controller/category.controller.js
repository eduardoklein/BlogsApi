const categoryService = require('../services/category.service');

const getAllCategories = async (req, res) => {
  const result = await categoryService.getAllCategories(req, res);
  return res.status(200).json(result);
};

const createCategory = async (req, res) => {
  const result = await categoryService.createCategory(req, res);
  return res.status(201).json(result);
};

module.exports = {
  createCategory,
  getAllCategories,
};