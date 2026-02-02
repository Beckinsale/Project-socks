const router = require('express').Router();
const { Products } = require('../../../db/models');
const verifyAccessToken = require('../../../middleware/verifyAccessToken');
const verifyProductsAuthor = require('../../../middleware/verifyProductsAuthor');
const checkRole = require('../../../middleware/checkRole');
const prepareUpdateData = require('../../../utils/prepareUpdateData');

router.get('/', async (req, res) => {
  try {
    const products = await Products.findAll({
      include: [
        {
          association: 'seller',
          attributes: ['username', 'email'],
        },
      ],
    });

    if (products.length === 0) {
      return res.status(200).json({
        message: 'Нет товаров',
        data: [],
      });
    }

    res.status(200).json({ data: products });
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ error: 'Ошибка, товары не найдены' });
  }
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const product = await Products.findByPk(+id, {
      raw: true,
    });

    if (!product) {
      return res.status(404).json({
        error: 'Товар не найден',
      });
    }

    res.status(200).json({ data: product });
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ error: 'Ошибка, товар не найден' });
  }
});

router.post('/', verifyAccessToken, checkRole('seller'), async (req, res) => {
  const { id: userId } = res.locals.user;
  const { title, article, description, price, photo, stock } = req.body;

  if (!(title && price)) {
    console.error('Не заполнены обязательные поля: название, цена');

    return res.status(400).json({
      error: 'Не заполнены обязательные поля: название, цена',
    });
  }

  try {
    const product = await Products.create({
      title,
      article,
      description,
      price,
      photo,
      stock,
      sellerId: userId,
    });

    res.status(201).json({
      message: 'Товар создан',
      data: product,
    });
  } catch (err) {
    console.error(`error ${req.method} ${req.path} `, err);
    res.status(500).json({ message: 'Ошибка, товар не создан' });
  }
});

router.put(
  '/:id',
  verifyAccessToken,
  verifyProductsAuthor,
  async (req, res) => {
    const { product } = res.locals;
    const { title, article, description, price, photo, stock } = req.body;

    const updateProductData = prepareUpdateData({
      title,
      article,
      description,
      price,
      photo,
      stock,
    });

    try {
      const updatedProduct = await product.update(updateProductData);

      res.status(201).json({
        message: 'Товар обновлён',
        data: updatedProduct,
      });
    } catch (err) {
      console.error(`error ${req.method} ${req.path} `, err);
      res.status(500).json({ error: 'Ошибка, товар не обновился' });
    }
  },
);

router.delete(
  '/:id',
  verifyAccessToken,
  verifyProductsAuthor,
  async (req, res) => {
    const { product } = res.locals;

    try {
      await product.destroy();

      res.status(204).json({
        message: 'Товар удалён',
      });
    } catch (err) {
      console.error(`error ${req.method} ${req.path} `, err);
      res.status(500).json({ error: 'Ошибка, не удалось удалить товар' });
    }
  },
);

module.exports = router;
