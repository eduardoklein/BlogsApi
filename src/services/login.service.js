const { User } = require('../models');

const validateLogin = async (email, password) => {
  const result = await User.findOne({ where: { email, password } });
  if (!result) throw Error('Invalid fields');
  return result;
};

module.exports = {
  validateLogin,
};