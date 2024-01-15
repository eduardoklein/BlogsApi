const emailRegex = require('../utils/regex');
const { findUser } = require('../services/user.service');

const validateNewUser = async (req, res, next) => {
  const { displayName, email, password } = req.body;
  const result = await findUser(req, res);
  if (displayName.length < 8) {
    return res.status(400).json({ 
      message: '"displayName" length must be at least 8 characters long' });
  }
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      message: '"email" must be a valid email' });
  }
  if (password.length < 6) {
    return res.status(400).json({ 
      message: '"password" length must be at least 6 characters long' });
  }
  if (result.length > 0) {
    return res.status(409).json({ message: 'User already registered' });
  }
  next();
};

module.exports = validateNewUser;