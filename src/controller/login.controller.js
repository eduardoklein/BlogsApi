const userService = require('../services/login.service');

const validateLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    await userService.validateLogin(email, password);
    return res.status(200).json({ message: 'Success!' });
  } catch (error) {
    return res.status(400).json({ message: 'RIP' });
  }
};

module.exports = {
  validateLogin,
};