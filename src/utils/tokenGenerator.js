const jwt = require('jsonwebtoken');

const secret = 'suaSenhaSecreta';

const generateToken = (id) => {
  const token = jwt.sign({ sub: { id } }, secret, { expiresIn: '1d', algorithm: 'HS256' });
  return token;
};

module.exports = generateToken;