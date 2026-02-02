require('dotenv').config({ quiet: true });
const app = require('./app');

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Сервер запущен на ${PORT} порту`);
});
