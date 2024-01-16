const generateToken = require('../utils/tokenGenerator');
const userService = require('../services/login.service');

const validateLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userService.validateLogin(email, password);
    const token = generateToken(user.id);
    return res.status(200).json({ token });
  } catch (error) {
    return res.status(400).json({ message: 'Invalid fields' });
  }
};

module.exports = {
  validateLogin,
};