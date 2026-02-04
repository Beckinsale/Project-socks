const userRouter = require('./user/user.routes');
const tokensRouter = require('./tokens/tokens.routes');
const socksRouter = require('./socks/socks.routes');
const cartsRouter = require('./carts/orders.routes');

const indexRouter = require('express').Router();

indexRouter.use('/user', userRouter);
indexRouter.use('/tokens', tokensRouter);
indexRouter.use('/socks', socksRouter);
indexRouter.use('/orders', cartsRouter);

module.exports = indexRouter;
