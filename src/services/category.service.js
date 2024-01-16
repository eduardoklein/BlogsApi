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

// const getUserById = async (req, res) => {
//   const { id } = req.params;
//   const result = await User.findAll({ where: { id }, attributes: { exclude: ['password'] } });
//   if (result.length < 1) {
//     return res.status(404).json({ message: 'User does not exist' });
//   }
//   return result;
// };

// const findUser = async (req, _res) => {
//   const { email } = req.body;
//   const result = await User.findAll({ where: { email } });
//   return result;
// };

module.exports = {
  createCategory,
  getAllCategories,
//   findUser,
//   getUserById,
};