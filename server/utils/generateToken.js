const jwt = require('jsonwebtoken');
const { accessToken, refreshToken } = require('../src/config/token.config');

function generateToken(payload) {
  return {
    accessToken: jwt.sign(payload, process.env.SECRET_ACCESS, accessToken),
    refreshToken: jwt.sign(payload, process.env.SECRET_REFRESH, refreshToken),
  };
}

module.exports = generateToken;
