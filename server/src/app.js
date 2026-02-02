const express = require('express');
const app = express();
const indexRouter = require('./routes/index.routes');
const serverConfig = require('./config/server.config');

serverConfig(app);

app.use('/api', indexRouter);

module.exports = app;
