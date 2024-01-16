const { Category } = require('../models');

const createCategory = async (req, _res) => {
  const { name } = req.body;
  const result = await Category.create({ name });
  return result;
};

// const getAllUsers = async (_req, _res) => {
//   const result = await User.findAll({ attributes: { exclude: ['password'] } });
//   return result;
// };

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
//   findUser,
//   getAllUsers,
//   getUserById,
};