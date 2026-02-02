const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const { Users, Products } = require('../../../db/models');
const createToken = require('../../../utils/generateToken');
const cookieConfig = require('../../config/cookie.config');
const verifyAccessToken = require('../../../middleware/verifyAccessToken');
const checkRole = require('../../../middleware/checkRole');

router.get('/roles', async (req, res) => {
  try {
    const users = await Users.findOne();
    const roles = await users.rawAttributes.role.values;

    if (!roles || roles.length === 0) {
      return res.status(404).json({
        error: 'Роль не найдена',
      });
    }

    res.status(200).json({ data: roles });
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ error: 'Ошибка, не удалось найти роль' });
  }
});

router.get(
  '/products',
  verifyAccessToken,
  checkRole('seller'),
  async (req, res) => {
    const { id: userId } = res.locals.user;

    try {
      const products = await Products.findAll({
        where: { sellerId: userId },
        order: [['createdAt', 'DESC']],
      });

      if (products.length === 0) {
        return res.status(200).json({
          message: 'Нет товаров',
          data: [],
        });
      }

      res.status(200).json({ data: products });
    } catch (err) {
      console.error(`error ${req.method} ${req.path} `, err);
      res.status(500).json({ message: 'Ошибка, товар не создан' });
    }
  },
);

router.get('/', verifyAccessToken, (_, res) => {
  const { user } = res.locals;
  res.json({ message: 'OK', user });
});

router.post('/register', async (req, res) => {
  const { username, email, password, role } = req.body;

  if (!(username && email && password)) {
    return res.status(409).json({
      error: 'Заполнена не вся информация',
    });
  }

  try {
    const [user, isCreated] = await Users.findOrCreate({
      where: { email },
      defaults: { username, email, password, role },
    });

    if (!isCreated) {
      return res
        .status(400)
        .json({ message: 'Пользователь с таким email уже существует' });
    }

    const sendUser = user.toJSON();
    const { accessToken, refreshToken } = createToken({ user: sendUser });

    res.cookie('refreshToken', refreshToken, cookieConfig).json({
      user: sendUser,
      accessToken,
    });
  } catch (error) {
    console.log('Упал эндпоинд /register', error);
    res.status(500).send('Упал эндпоинд /register, извините');
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!(email && password)) {
    res.status(409).json({ error: 'Заполнена не вся информация' });
    return;
  }

  try {
    const user = await Users.scope('withPassword').findOne({
      where: { email },
      raw: true,
    });

    if (!user) {
      res.status(404).json({ message: 'Неверный email или пароль' });
      return;
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      res.status(400).json({ message: 'Неверный email или пароль' });
      return;
    }

    const { accessToken, refreshToken } = createToken({ user });

    res
      .status(200)
      .cookie('refreshToken', refreshToken, cookieConfig)
      .json({ message: 'Авторизация успешна', user, accessToken });
  } catch (error) {
    console.log('Упал эндпоинд login', error);
    res.status(500).json({ message: 'Упал эндпоинд login' });
  }
});

router.post('/logout', (_, res) => {
  res.clearCookie('refreshToken').json({ message: 'OK' });
});

module.exports = router;
