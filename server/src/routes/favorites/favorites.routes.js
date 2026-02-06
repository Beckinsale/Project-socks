const router = require('express').Router();
const { Favorites } = require('../../../db/models');
const verifyAccessToken = require('../../../middleware/verifyAccessToken');

router.get('/', verifyAccessToken, async (_, res) => {
  const { id: userId } = res.locals.user;

  try {
    const favorites = await Favorites.findAll({
      where: { userId },
      /*  include: [{ association: 'customSock' }], */
      include: [
        {
          association: 'customSock',
          include: ['color', 'pattern', 'picture'],
        },
      ],
    });

    res.json({ data: favorites });
  } catch (error) {
    console.error('Ошибка получения избранного: ', error);
    res.status(500).json({ message: 'Ошибка, не удалось загрузить избранное' });
  }
});

router.post('/', verifyAccessToken, async (req, res) => {
  const { id: userId } = res.locals.user;
  const { id: customSockId } = req.body;

  if (!customSockId) {
    return res.status(400).json({ message: 'Не указан ID носка' });
  }

  try {
    const [favorite, created] = await Favorites.findOrCreate({
      where: {
        userId,
        customSockId,
      },
    });

    if (created) {
      return res.status(201).json({
        message: 'Успешно добавлено в избранное',
        isFavorite: true,
        data: favorite,
      });
    }

    await favorite.destroy();

    return res.status(200).json({
      message: 'Удалено из избранного',
      isFavorite: false,
    });
  } catch (error) {
    console.error('Ошибка добавления в избранное: ', error);
    res
      .status(500)
      .json({ message: 'Ошибка, не удалось добавить в избранное' });
  }
});

router.delete('/:id', verifyAccessToken, async (req, res) => {
  const { id: userId } = res.locals.user;
  const customSockId = req.params.id;

  try {
    const deletedCount = await Favorites.destroy({
      where: {
        userId,
        customSockId,
      },
    });

    if (deletedCount === 0) {
      return res.status(404).json({ message: 'Носок не найден в избранном' });
    }

    const favorites = await Favorites.findAll({
      where: { userId },
      include: [{ association: 'customSock' }],
    });

    res.status(200).json({ message: 'Удалено из избранного', data: favorites });
  } catch (error) {
    console.error('Ошибка, не удалось удалить из избранного: ', error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});

module.exports = router;
