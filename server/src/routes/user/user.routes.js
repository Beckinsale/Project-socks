const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const { Users, Orders, CustomSocks } = require('../../../db/models');
const createToken = require('../../../utils/generateToken');
const cookieConfig = require('../../config/cookie.config');
const verifyAccessToken = require('../../../middleware/verifyAccessToken');
const prepareUpdateData = require('../../../utils/prepareUpdateData');
const verifyProfileOwner = require('../../../middleware/verifyProfileOwner');
const { Op } = require('sequelize');

router.get('/profile', verifyAccessToken, async (req, res) => {
  const { id: userId } = res.locals.user;

  try {
    const orders = await Orders.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']],
    });

    const customSocks = await CustomSocks.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']],
    });

    const user = await Users.findByPk(userId, {
      raw: true,
    });

    console.log(user);

    res.status(200).json({
      data: {
        orders,
        customSocks,
        user,
      },
    });
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ message: 'Ошибка получения профиля' });
  }
});

router.put(
  '/profile/:id',
  verifyAccessToken,
  verifyProfileOwner,
  async (req, res) => {
    const { profile } = res.locals;
    const { username, email } = req.body;

    const isExistingEmail = await Users.findOne({
      where: {
        email,
        id: {
          [Op.ne]: profile.id,
        },
      },
    });

    if (isExistingEmail) {
      return res
        .status(400)
        .json({ message: 'Этот email уже занят другим пользователем' });
    }

    const updateUserData = prepareUpdateData({
      username,
      email,
    });

    try {
      const updatedUser = await profile.update(updateUserData);

      res.status(200).json({ data: { user: updatedUser } });
    } catch (err) {
      console.error(`error ${req.method} ${req.path} `, err);
      res.status(500).json({ message: 'Ошибка обновления профиля' });
    }
  },
);

router.get('/', verifyAccessToken, (_, res) => {
  const { user } = res.locals;
  res.json({ message: 'OK', user });
});

router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  if (!(username && email && password)) {
    return res.status(409).json({
      error: 'Заполнена не вся информация',
    });
  }

  try {
    const [user, isCreated] = await Users.findOrCreate({
      where: { email },
      defaults: { username, email, password },
    });

    if (!isCreated) {
      return res
        .status(400)
        .json({ message: 'Пользователь с таким email уже существует' });
    }

    const sendUser = user.toJSON();
    const { accessToken, refreshToken } = createToken({ user: sendUser });

    await user.update({ refToken: refreshToken });

    res.cookie('refreshToken', refreshToken, cookieConfig).json({
      message: 'Регистрация успешна',
      user: sendUser,
      accessToken,
    });
  } catch (error) {
    console.log('Упал эндпоинд /register', error);
    res.status(500).send('Ошибка сервера, извините');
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

    const sendUser = user.toJSON();
    const { accessToken, refreshToken } = createToken({ user: sendUser });

    await user.update({ refToken: refreshToken });

    res
      .status(200)
      .cookie('refreshToken', refreshToken, cookieConfig)
      .json({ message: 'Авторизация успешна', user: sendUser, accessToken });
  } catch (error) {
    console.log('Упал эндпоинд login', error);
    res.status(500).json({ message: 'Ошибка сервера, извините' });
  }
});

router.post('/logout', verifyAccessToken, async (_, res) => {
  const { id } = res.locals.user;

  try {
    await Users.update({ refToken: null }, { where: { id } });
    res.clearCookie('refreshToken').json({ message: 'Выход успешно выполнен' });
  } catch (error) {
    console.error('Ошибка при логауте:', error);
    res
      .clearCookie('refreshToken')
      .json({ message: 'Выход выполнен (с ошибкой сервера)' });
  }
});

module.exports = router;
