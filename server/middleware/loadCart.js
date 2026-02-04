const { Orders } = require('../db/models');

async function loadCart(req, res, next) {
  const { user } = res.locals;

  try {
    const [cart] = await Orders.findOrCreate({
      where: { userId: user.id, status: 'cart' },
      defaults: {
        userId: user.id,
        status: 'cart',
        totalPrice: 0,
      },
      include: [
        {
          association: 'customSocks',
        },
      ],
    });

    res.locals.cart = cart;
    next();
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ error: 'Корзина не найдена' });
  }
}

module.exports = loadCart;
