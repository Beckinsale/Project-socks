const jwt = require('jsonwebtoken');

const verifyAccessToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    console.error('Отсутствует заголовок авторизации');

    return res.status(401).json({
      error: 'Отсутствует заголовок авторизации',
    });
  }

  const token = authHeader.split(' ')[1];

  if (!token) {
    console.error('Отсутствует токен');

    return res.status(401).json({
      error: 'Отсутствует токен',
    });
  }

  try {
    const { user } = jwt.verify(token, process.env.SECRET_ACCESS);

    if (!user || !user.id) {
      return res.status(403).json({
        message: 'Неверный токен',
      });
    }

    res.locals.user = user;
    next();
  } catch (error) {
    console.log('Ошибка валидации токена', error);
    return res.status(403).json({ message: 'Не валидный access' });
  }
};

module.exports = verifyAccessToken;
