const { Users } = require('../db/models');

const verifyProfileOwner = async (req, res, next) => {
  const { id: userId } = res.locals.user;
  const { id: profileId } = req.params;

  if (Number.isNaN(Number(profileId))) {
    return res.status(400).json({ message: 'Некорректный id профиля' });
  }

  try {
    const profile = await Users.findOne({
      where: { id: Number(profileId) },
    });

    if (!profile) {
      return res.status(404).json({
        message: 'Профиль не найден',
      });
    }

    if (userId !== profile.id) {
      return res.status(403).json({
        message: 'Не хватает прав',
      });
    }

    res.locals.profile = profile;
    next();
  } catch (err) {
    console.error('Ошибка в verifyProfileOwner:', err);
    return res.status(500).json({
      message: 'Ошибка сервера',
    });
  }
};

module.exports = verifyProfileOwner;
