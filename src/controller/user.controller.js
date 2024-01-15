const userService = require('../services/user.service');
const generateToken = require('../utils/tokenGenerator');

const createUser = async (req, res) => {
  const { email } = req.body;
  await userService.createUser(req, res);
  const token = generateToken(email);
  return res.status(201).json({ token });
};

module.exports = {
  createUser,
};