function checkRole(role) {
  return (_, res, next) => {
    const user = res.locals.user;

    if (!user) {
      return res.status(401).json({
        message: 'Пользователь не авторизован',
      });
    }
    if (user.role !== role)
      return res.status(403).json({
        message: `Доступ для роли ${user.role} запрещён`,
      });

    next();
  };
}

module.exports = checkRole;
