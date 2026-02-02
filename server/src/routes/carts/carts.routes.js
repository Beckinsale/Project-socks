const express = require('express');
const router = express.Router();
const { Products, Carts, Cart_Items } = require('../../../db/models');
const verifyAccessToken = require('../../../middleware/verifyAccessToken');
const loadCart = require('../../../middleware/loadCart');
const loadCartItem = require('../../../middleware/loadCartItem');
const validateNumbers = require('../../../middleware/validateNumbers');
const checkRole = require('../../../middleware/checkRole');

router.get(
  '/',
  verifyAccessToken,
  checkRole('buyer'),
  loadCart,
  async (_, res) => {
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
  },
);

router.post(
  '/items',
  verifyAccessToken,
  checkRole('buyer'),
  validateNumbers(['productId', 'quantity']),
  async (req, res) => {
    const { user } = res.locals;
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
      console.error('Не заполнены обязательные поля: id товара, количество');

      return res.status(400).json({
        error: 'Не заполнены обязательные поля: id товара, количество',
      });
    }

    try {
      const product = await Products.findByPk(+productId);

      if (!product) {
        return res.status(404).json({
          error: 'Товар не найден',
        });
      }

      const [cart] = await Carts.findOrCreate({
        where: { userId: user.id },
        defaults: {
          userId: user.id,
        },
      });

      const cartItems = await Cart_Items.findOrCreate({
        where: { cartId: cart.id, productId },
        defaults: {
          cartId: cart.id,
          productId,
          quantity,
        },
      });

      if (!cartItems[1]) {
        await cartItems[0].update({
          quantity: cartItems[0].quantity + Number(quantity),
        });
      }

      res.status(201).json({
        message: 'Товар добавлен в корзину',
        product,
        quantity: cartItems[0].quantity,
      });
    } catch (err) {
      console.error(`error ${req.method} ${req.path} `, err);
      res.status(500).json({ error: 'Ошибка добавления товара в корзину' });
    }
  },
);

router.put(
  '/items/:id',
  verifyAccessToken,
  checkRole('buyer'),
  loadCart,
  loadCartItem,
  validateNumbers(['productId', 'quantity']),
  async (req, res) => {
    const { quantity } = req.body;
    const cartItem = res.locals.cartItem;

    try {
      const updatedcartItem = await cartItem.update({
        quantity: +quantity,
      });

      res.json({
        message: 'Количество товара в корзине изменено',
        updatedcartItem,
      });
    } catch (err) {
      console.error(`error ${req.method} ${req.path} `, err);
      res
        .status(500)
        .json({ error: 'Ошибка, количество товара в корзине не обновилось' });
    }
  },
);

router.delete(
  '/items/:id',
  verifyAccessToken,
  checkRole('buyer'),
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
