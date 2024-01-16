const categoryService = require('../services/category.service');

const getAllCategories = async (req, res) => {
  const result = await categoryService.getAllCategories(req, res);
  return res.status(200).json(result);
};

// const getUserById = async (req, res) => {
//   const result = await userService.getUserById(req, res);
//   return res.status(200).json(result[0]);
// };

const createCategory = async (req, res) => {
  const result = await categoryService.createCategory(req, res);
  return res.status(201).json(result);
};

module.exports = {
  createCategory,
  getAllCategories,
//   getUserById,
};