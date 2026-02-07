const userRouter = require('./user/user.routes');
const tokensRouter = require('./tokens/tokens.routes');
const socksRouter = require('./socks/socks.routes');
const ordersRouter = require('./orders/orders.routes');
const resourcesRouter = require('./resources/resources.routes');
const favoritesRouter = require('./favorites/favorites.routes');

const indexRouter = require('express').Router();

indexRouter.use('/user', userRouter);
indexRouter.use('/tokens', tokensRouter);
indexRouter.use('/socks', socksRouter);
indexRouter.use('/orders', ordersRouter);
indexRouter.use('/resources', resourcesRouter);
indexRouter.use('/favorites', favoritesRouter);

module.exports = indexRouter;
