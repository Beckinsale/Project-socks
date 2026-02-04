const express = require('express');
const router = express.Router();
const { Products, Carts, Cart_Items } = require('../../../db/models');
const verifyAccessToken = require('../../../middleware/verifyAccessToken');
const loadCart = require('../../../middleware/loadCart');
const loadCartItem = require('../../../middleware/loadCartItem');
const validateNumbers = require('../../../middleware/validateNumbers');

router.get('/', verifyAccessToken, loadCart, async (_, res) => {
  const cart = res.locals.cart;
  const cartItems = cart.products.map((product) => {
    const { dataValues } = product;
    const { Cart_Items, ...rest } = dataValues;
    return { ...rest, quantity: Cart_Items.quantity };
  });

  const sumItems = cartItems.reduce(
    (acc, product) => (acc += product.price * product.quantity),
    0,
  );

  res.status(200).json({ data: cartItems, sum: sumItems });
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

    if (!(name && price && quantity && colorId && patternId && pictureId)) {
      console.error('Не заполнены обязательные поля');

      return res.status(400).json({
        error: 'Не заполнены обязательные поля',
      });
    }

    try {
      const sock = await CustomSocks.create({
        name,
        price: +price,
        quantity: 1,
        colorId,
        patternId,
        pictureId,
        orderId: cart.id,
        userId,
      });

      res.status(201).json({
        message: 'Носок добавлен в корзину',
        data: {
          sock,
          cart,
        },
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
    const sock = res.locals.cartItem;

    try {
      if (action === 'increase') {
        await sock.increment('quantity');
        await cart.increment('totalPrice', { by: sock.price });

        return res.json({
          message: 'Количество увеличено',
          quantity: sock.quantity + 1,
          cartTotal: cart.total_price + sock.price,
        });
      }

      if (action === 'decrease') {
        if (sock.quantity > 1) {
          await sock.decrement('quantity');
          await cart.decrement('total_price', { by: sock.price });

          return res.json({
            message: 'Количество уменьшено',
            quantity: sock.quantity - 1,
            cartTotal: cart.total_price - sock.price,
          });
        } else {
          await sock.destroy();
          await cart.decrement('total_price', { by: sock.price });

          return res.json({
            message: 'Товар удален из корзины',
            quantity: 0,
            cartTotal: cart.total_price - sock.price,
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
    const cartItem = res.locals.cartItem;

    try {
      await cartItem.destroy();
      res.status(204).end();
    } catch (err) {
      console.error(`error ${req.method} ${req.path} `, err);
      res.status(500).json({ error: 'Ошибка, товар не удалился' });
    }
  },
);

module.exports = router;
