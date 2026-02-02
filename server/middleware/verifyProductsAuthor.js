const { Products } = require('../db/models');

const verifyProductsAuthor = async (req, res, next) => {
  const { id: userId } = res.locals.user;
  const { id: productId } = req.params;

  if (Number.isNaN(Number(productId))) {
    return res.status(400).json({ message: 'Некорректный id товара' });
  }

  try {
    const product = await Products.findOne({
      where: { id: Number(productId) },
    });

    if (!product) {
      return res.status(404).json({
        message: 'Товар не найден',
      });
    }

    if (userId !== product.sellerId) {
      return res.status(403).json({
        message: 'Не хватает прав',
      });
    }

    res.locals.product = product;
    next();
  } catch (err) {
    console.error('Ошибка в verifyProductsAuthor:', err);
    return res.status(500).json({
      message: 'Ошибка сервера',
    });
  }
};

module.exports = verifyProductsAuthor;
