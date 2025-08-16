const jwt = require('jsonwebtoken');

const ACCESS_SECRET = process.env.ACCESS_TOKEN_SECRET || process.env.JWT_SECRET;
const REFRESH_SECRET = process.env.REFRESH_TOKEN_SECRET || process.env.JWT_SECRET;

function createAccessToken(id) {
  return jwt.sign({ id }, ACCESS_SECRET, { expiresIn: '15m' });
}

function createRefreshToken(id) {
  return jwt.sign({ id }, REFRESH_SECRET, { expiresIn: '7d' });
}

module.exports = { createAccessToken, createRefreshToken };
