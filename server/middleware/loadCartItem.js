const { CustomSocks } = require('../db/models');

async function loadCartItem(req, res, next) {
  const customSockId = req.params.id;
  const cart = res.locals.cart;

  try {
    const cartItem = await CustomSocks.findOne({
      where: {
        id: customSockId,
        orderId: cart.id,
      },
    });

    if (!cartItem) {
      return res.status(404).json({
        error: 'Носок не найден в корзине',
      });
    }

    res.locals.cartItem = cartItem;
    next();
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ error: 'Ошибка поиска носка в корзине' });
  }
}

module.exports = loadCartItem;
