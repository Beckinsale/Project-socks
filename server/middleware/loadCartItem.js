const { CustomSocks } = require('../db/models');

async function loadCartItem(req, res, next) {
  const customSockId = req.params.id;
  const cart = res.locals.cart;

  try {
    const sock = await CustomSocks.findOne({
      where: {
        id: customSockId,
        orderId: cart.id,
      },
      include: ['favorites'],
    });

    if (!sock) {
      return res.status(404).json({
        error: 'Носок не найден в корзине',
      });
    }

    res.locals.sock = sock;
    next();
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ error: 'Ошибка поиска носка в корзине' });
  }
}

module.exports = loadCartItem;
