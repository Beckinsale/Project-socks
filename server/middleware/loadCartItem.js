const { Cart_Items } = require('../db/models');

async function loadCartItem(req, res, next) {
  const productId = req.params.id;
  const cart = res.locals.cart;

  try {
    const cartItem = await Cart_Items.findOne({
      where: {
        cartId: cart.id,
        productId,
      },
    });

    if (!cartItem) {
      return res.status(404).json({
        error: 'Товар не найден в корзине',
      });
    }

    res.locals.cartItem = cartItem;
    next();
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ error: 'Товары в корзине не найдены' });
  }
}

module.exports = loadCartItem;
