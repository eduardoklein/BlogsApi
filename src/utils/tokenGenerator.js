const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET || 'suaSenhaSecreta';

const generateToken = (id) => {
  const token = jwt.sign({ sub: { id } }, secret, { expiresIn: '1d', algorithm: 'HS256' });
  return token;
};

module.exports = generateToken;