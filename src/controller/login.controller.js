const jwt = require('jsonwebtoken');
const userService = require('../services/login.service');

const secret = process.env.JWT_SECRET || 'suaSenhaSecreta';

const validateLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    await userService.validateLogin(email, password);
    const jwtConfig = {
      expiresIn: '1d',
      algorithm: 'HS256',
    };
    const token = jwt.sign({ data: { email } }, secret, jwtConfig);
    console.log(token);
    return res.status(200).json({ token });
  } catch (error) {
    return res.status(400).json({ message: 'Invalid fields' });
  }
};

module.exports = {
  validateLogin,
};