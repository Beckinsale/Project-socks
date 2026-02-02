const userRouter = require('./user/user.routes');
const tokensRouter = require('./tokens/tokens.routes');
const productsRouter = require('./products/products.routes');
const cartsRouter = require('./carts/carts.routes');

const indexRouter = require('express').Router();

indexRouter.use('/user', userRouter);
indexRouter.use('/tokens', tokensRouter);
indexRouter.use('/products', productsRouter);
indexRouter.use('/cart', cartsRouter);

module.exports = indexRouter;
