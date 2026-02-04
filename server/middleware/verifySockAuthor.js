const { CustomSocks } = require('../db/models');

const verifySockAuthor = async (req, res, next) => {
  const { id: userId } = res.locals.user;
  const { id: socklId } = req.params;

  if (Number.isNaN(Number(socklId))) {
    return res.status(400).json({ message: 'Некорректный id носка' });
  }

  try {
    const sock = await CustomSocks.findOne({
      where: { id: Number(socklId) },
    });

    if (!sock) {
      return res.status(404).json({
        message: 'Носок не найден',
      });
    }

    if (userId !== sock.userId) {
      return res.status(403).json({
        message: 'Не хватает прав',
      });
    }

    res.locals.sock = sock;
    next();
  } catch (err) {
    console.error('Ошибка в verifyProductsAuthor:', err);
    return res.status(500).json({
      message: 'Ошибка сервера',
    });
  }
};

module.exports = verifySockAuthor;
