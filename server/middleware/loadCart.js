const { Carts } = require('../db/models');

async function loadCart(req, res, next) {
  const { user } = res.locals;

  try {
    const cart = await Carts.findOne({
      where: { userId: user.id },
      include: [
        {
          association: 'products',
          raw: true,
          through: {
            attributes: ['quantity'],
          },
        },
      ],
    });

    if (!cart) {
      return res.status(200).json({
        data: [],
        message: 'Корзина не найдена',
      });
    } else if (!cart.products.length) {
      return res.status(200).json({
        data: [],
        message: 'Товары в корзине не найдены',
      });
    }

    res.locals.cart = cart;
    next();
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ error: 'Корзина не найдена' });
  }
}

module.exports = loadCart;
