const express = require('express');
const router = express.Router();
const { CustomSocks, Orders } = require('../../../db/models');
const verifyAccessToken = require('../../../middleware/verifyAccessToken');
const loadCart = require('../../../middleware/loadCart');
const loadCartItem = require('../../../middleware/loadCartItem');
const validateNumbers = require('../../../middleware/validateNumbers');
const EmailSend = require('../../../servise/mailSend')

router.get('/', verifyAccessToken, async (req, res) => {
  const { id: userId } = res.locals.user;

  try {
    const orders = await Orders.findAll({
      where: { userId, status: 'paid' },
      order: [['createdAt', 'DESC']],
      include: [
        {
          association: 'customSocks',
          attributes: [
            'id',
            'price',
            'quantity',
            'colorId',
            'patternId',
            'pictureId',
          ],
          include: [
            {
              association: 'pattern',
              attributes: ['name', 'filename'],
            },
            {
              association: 'picture',
              attributes: ['name', 'filename'],
            },
            {
              association: 'color',
              attributes: ['name', 'code'],
            },
          ],
        },
      ],
    });
    res.status(200).json({ data: orders });
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ message: 'Ошибка, носки не получены' });
  }
});

router.get('/cart', verifyAccessToken, async (req, res) => {
  const { id: userId } = res.locals.user;

  try {
    const carts = await Orders.findAll({
      where: { userId, status: 'cart' },
      order: [['createdAt', 'DESC']],
      include: [
        {
          association: 'customSocks',
          attributes: [
            'id',
            'name',
            'price',
            'quantity',
            'colorId',
            'patternId',
            'pictureId',
          ],
          include: [
            {
              association: 'pattern',
              attributes: ['name', 'filename'],
            },
            {
              association: 'picture',
              attributes: ['name', 'filename'],
            },
            {
              association: 'color',
              attributes: ['name', 'code'],
            },
          ],
        },
      ],
    });
    res.status(200).json({ data: carts });
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ message: 'Ошибка, носки не получены' });
  }
});

router.post('/', verifyAccessToken, loadCart, async (req, res) => {
  const cart = res.locals.cart;


  try {
    const socksCount = await CustomSocks.count({
      where: { orderId: cart.id },
    });

    if (socksCount === 0) {
      return res.status(400).json({
        error: 'Корзина пуста. Добавьте товары перед оформлением.',
      });
    }


    const dataESend = {
  orderId: cart.id,
  items: cart.customSocks.map(el => ({
    name: el.dataValues.name,
    price: el.dataValues.price,
    quantity: el.dataValues.quantity,
    color: el.color?.dataValues?.name,
    pattern: el.pattern?.dataValues?.name,
    picture: el.picture?.dataValues?.name
  }))
}

    await EmailSend.send(dataESend);

    await cart.update({
      status: 'paid',
    });

    res.status(200).json({
      message: 'Заказ успешно оформлен',
      data: cart,
    });
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ message: 'Ошибка при оформлении заказа' });
  }
});

router.post(
  '/cart',
  verifyAccessToken,
  validateNumbers,
  loadCart,
  async (req, res) => {
    const { id: userId } = res.locals.user;
    const { name, price, quantity, colorId, patternId, pictureId } = req.body;
    const cart = res.locals.cart;

    if (!(price && quantity && colorId)) {
      console.error('Не заполнены обязательные поля');

      return res.status(400).json({
        error: 'Не заполнены обязательные поля',
      });
    }

    try {
      // 1. Сначала ищем, нет ли такого носка уже в этой корзине
      let sock = await CustomSocks.findOne({
        where: {
          orderId: cart.id,
          colorId,
          patternId: patternId || null,
          pictureId: pictureId || null,
          userId,
        },
      });

      if (sock) {
        // Если есть — просто увеличиваем количество
        await sock.increment('quantity');
      } else {
        // 2. Если в корзине нет, ищем "свободный" носок (дизайн без заказа, например из избранного)
        sock = await CustomSocks.findOne({
          where: {
            orderId: null,
            colorId,
            patternId: patternId || null,
            pictureId: pictureId || null,
            userId,
          },
        });

        if (sock) {
          // Если нашли свободный — привязываем его к корзине
          await sock.update({ orderId: cart.id, quantity: 1, name: name || sock.name });
        } else {
          // 3. И только если ничего не нашли — создаем новый
          sock = await CustomSocks.create({
            name: name || 'Временное имя',
            price: +price,
            quantity: 1,
            colorId,
            patternId,
            pictureId,
            orderId: cart.id,
            userId,
          });

          if (!name) {
            await sock.update({ name: `Носок #${sock.id}` });
          }
        }
      }

      await cart.increment('totalPrice', { by: price });
      await cart.reload({
        include: [{ association: 'customSocks' }],
      });

      res.status(201).json({
        message: 'Носок добавлен в корзину',
        data: cart,
      });
    } catch (err) {
      console.error(`error ${req.method} ${req.path} `, err);
      res.status(500).json({ message: 'Ошибка, носок не создан' });
    }
  },
);

router.put(
  '/cart/items/:id',
  verifyAccessToken,
  loadCart,
  loadCartItem,
  async (req, res) => {
    const { action } = req.body;
    const cart = res.locals.cart;
    const sock = res.locals.sock;

    try {
      if (action === 'increase') {
        await sock.increment('quantity');
        await cart.increment('totalPrice', { by: sock.price });

        await sock.reload();
        await cart.reload();

        return res.json({
          message: 'Количество увеличено',
          data: {
            sock,
            cart,
          },
        });
      }

      if (action === 'decrease') {
        if (sock.quantity > 1) {
          await sock.decrement('quantity');
          await cart.decrement('totalPrice', { by: sock.price });

          await sock.reload();
          await cart.reload();

          return res.json({
            message: 'Количество уменьшено',
            data: {
              sock,
              cart,
            },
          });
        } else {
          if (sock.favorites && sock.favorites.length > 0) {
            await sock.update({ orderId: null });
          } else {
            await sock.destroy();
          }
          await cart.decrement('totalPrice', { by: sock.price });

          await cart.reload();

          return res.json({
            message: 'Товар удален из корзины',
            data: cart,
          });
        }
      }

      res.status(400).json({ message: 'Неверное действие' });
    } catch (err) {
      console.error(`error ${req.method} ${req.path} `, err);
      res
        .status(500)
        .json({ error: 'Ошибка, количество товара в корзине не обновилось' });
    }
  },
);

router.delete(
  '/cart/items/:id',
  verifyAccessToken,
  loadCart,
  loadCartItem,
  async (req, res) => {
    const sock = res.locals.sock;
    const cart = res.locals.cart;
    const { price, quantity } = sock;

    try {
      const newPrice = price * quantity;
      if (sock.favorites && sock.favorites.length > 0) {
        await sock.update({ orderId: null });
      } else {
        await sock.destroy();
      }
      await cart.decrement('totalPrice', { by: newPrice });
      await cart.reload();

      res.status(200).json({
        message: 'Успешно удалено из корзины',
        data: cart,
      });
    } catch (err) {
      console.error(`error ${req.method} ${req.path} `, err);
      res.status(500).json({ error: 'Ошибка, товар не удалился' });
    }
  },
);

module.exports = router;
