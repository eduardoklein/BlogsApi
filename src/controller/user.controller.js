const userService = require('../services/user.service');
const generateToken = require('../utils/tokenGenerator');

const getAllUsers = async (req, res) => {
  const result = await userService.getAllUsers(req, res);
  return res.status(200).json(result);
};

const getUserById = async (req, res) => {
  const result = await userService.getUserById(req, res);
  return res.status(200).json(result[0]);
};

const createUser = async (req, res) => {
  const { email } = req.body;
  await userService.createUser(req, res);
  const token = generateToken(email);
  return res.status(201).json({ token });
};

const deleteCurrentUser = async (req, res) => {
  await userService.deleteCurrentUser(req, res);
  return res.status(204).end();
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  deleteCurrentUser,
};