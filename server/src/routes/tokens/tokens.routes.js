const cookieConfig = require('../../config/cookie.config');
const verifyRefreshToken = require('../../../middleware/verifyRefreshToken');
const generateToken = require('../../../utils/generateToken');

const router = require('express').Router();

router.get('/refresh', verifyRefreshToken, (_, res) => {
  const { user } = res.locals;
  const { accessToken, refreshToken } = generateToken({ user });
  res
    .status(200)
    .cookie('refreshToken', refreshToken, cookieConfig)
    .json({ user, accessToken });
});

module.exports = router;
