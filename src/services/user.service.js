const { User } = require('../models');

const createUser = async (req, _res) => {
  const { displayName, email, password, image } = req.body;
  const result = await User.create({ displayName, email, password, image });
  return result;
};

const getAllUsers = async (_req, _res) => {
  const result = await User.findAll({ attributes: { exclude: ['password'] } });
  return result;
};

const getUserById = async (req, res) => {
  const { id } = req.params;
  const result = await User.findAll({ where: { id }, attributes: { exclude: ['password'] } });
  if (result.length < 1) {
    return res.status(404).json({ message: 'User does not exist' });
  }
  return result;
};

const findUser = async (req, _res) => {
  const { email } = req.body;
  const result = await User.findAll({ where: { email } });
  return result;
};

const deleteCurrentUser = async (req, _res) => {
  const { userId } = req;
  await User.destroy({ where: { id: userId } });
};

module.exports = {
  createUser,
  findUser,
  getAllUsers,
  getUserById,
  deleteCurrentUser,
};