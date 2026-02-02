const jwt = require('jsonwebtoken');

const verifyRefreshToken = (req, res, next) => {
  const { refreshToken } = req.cookies;

  try {
    const { user } = jwt.verify(refreshToken, process.env.SECRET_REFRESH);
    res.locals.user = user;
    next();
  } catch (error) {
    console.log('Не валидный refresh token');
    res.clearCookie('refreshToken');
    res.status(401).json({ message: 'Не валидный refresh token' });
  }
};

module.exports = verifyRefreshToken;
