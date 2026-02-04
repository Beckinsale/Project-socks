const router = require('express').Router();
const { Colors, Patterns, Pictures } = require('../../../db/models');

router.get('/', async (_, res) => {
  try {
    const [colors, patterns, pictures] = await Promise.all([
      Colors.findAll(),
      Patterns.findAll(),
      Pictures.findAll(),
    ]);

    res.json({
      data: {
        colors,
        patterns,
        pictures,
      },
    });
  } catch (error) {
    console.error('Ошибка получения справочников: ', error);
    res.status(500).json({ message: 'Не удалось загрузить данные' });
  }
});

module.exports = router;
