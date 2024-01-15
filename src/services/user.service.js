const { User } = require('../models');

const createUser = async (req, _res) => {
  const { displayName, email, password, image } = req.body;
  const result = await User.create({ displayName, email, password, image });
  return result;
};

const getAllUsers = async (_req, _res) => {
  const result = User.findAll({ attributes: { exclude: ['password'] } });
  console.log(result);
  return result;
};

const findUser = async (req, _res) => {
  const { email } = req.body;
  const result = await User.findAll({ where: { email } });
  return result;
};

module.exports = {
  createUser,
  findUser,
  getAllUsers,
};