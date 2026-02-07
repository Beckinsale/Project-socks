const router = require('express').Router();
const {
  CustomSocks,
  Orders,
  Colors,
  Patterns,
  Pictures,
} = require('../../../db/models');
const verifyAccessToken = require('../../../middleware/verifyAccessToken');
const verifySockAuthor = require('../../../middleware/verifySockAuthor');
const prepareUpdateData = require('../../../utils/prepareUpdateData');
const validateNumbers = require('../../../middleware/validateNumbers');
const loadCart = require('../../../middleware/loadCart');

router.get('/', verifyAccessToken, async (req, res) => {
  const { id: userId } = res.locals.user;

  try {
    const socks = await CustomSocks.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']],
      include: [
        { model: Colors, as: 'color' },
        { model: Patterns, as: 'pattern' },
        { model: Pictures, as: 'picture' },
      ],
    });

    res.status(200).json({ data: socks });
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ error: 'Ошибка, носки не найдены' });
  }
});

router.post('/', verifyAccessToken, validateNumbers, async (req, res) => {
  const { id: userId } = res.locals.user;
  const { name, price, colorId, patternId, pictureId } = req.body;

  if (!colorId) {
    return res.status(400).json({ error: 'Цвет обязателен' });
  }

  try {
    const newSock = await CustomSocks.create({
      name: name || 'Временное имя',
      price: price || 990,
      colorId,
      patternId: patternId || null,
      pictureId: pictureId || null,
      userId,
      quantity: 1,
    });

    if (!name) {
      await newSock.update({ name: `Носок #${newSock.id}` });
    }

    res.status(201).json({
      message: 'Дизайн сохранен',
      data: newSock,
    });
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ error: 'Ошибка при сохранении дизайна' });
  }
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const sock = await CustomSocks.findByPk(+id, {
      raw: true,
    });

    if (!sock) {
      return res.status(404).json({
        error: 'Носок не найден',
      });
    }

    res.status(200).json({ data: sock });
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ error: 'Ошибка, носок не найден' });
  }
});

router.put(
  '/:id',
  verifyAccessToken,
  verifySockAuthor,
  validateNumbers,
  async (req, res) => {
    const { sock } = res.locals;
    const { name, price, colorId, patternId, pictureId } = req.body;

    const updateSockData = prepareUpdateData({
      name,
      price,
      colorId,
      patternId,
      pictureId,
    });

    try {
      const updatedSock = await sock.update(updateSockData);

      res.status(201).json({
        message: 'Дизайн носка обновлён',
        data: updatedSock,
      });
    } catch (err) {
      console.error(`error ${req.method} ${req.path} `, err);
      res.status(500).json({ error: 'Ошибка, дизайн носка не обновился' });
    }
  },
);

router.delete(
  '/:id',
  verifyAccessToken,
  verifySockAuthor,
  loadCart,
  async (req, res) => {
    const { sock } = res.locals;
    const cart = res.locals.cart;
    const { price, quantity } = sock;

    try {
      await sock.destroy();

      const newPrice = price * quantity;
      await cart.decrement('totalPrice', { by: newPrice });
      await cart.reload();

      res.status(200).json({
        message: 'Носок удалён',
        data: cart,
      });
    } catch (err) {
      console.error(`error ${req.method} ${req.path} `, err);
      res.status(500).json({ error: 'Ошибка, не удалось удалить носок' });
    }
  },
);

module.exports = router;
