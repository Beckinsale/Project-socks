function validateNumbers(numbers = []) {
  return (req, res, next) => {
    for (const el of numbers) {      
      if (el === 'productId' && isNaN(+req.params.id || +req.body.productId)) {
        return res.status(400).json({
          error: 'Id товара должно быть положительным числом',
        });
      }

      if (el === 'price' && (isNaN(+req.body.price) || +req.body.price < 0)) {
        return res.status(400).json({
          error: 'Цена должна быть неотрицательным числом',
        });
      }

      if (el === 'stock' && (isNaN(+req.body.stock) || +req.body.stock < 0)) {
        return res.status(400).json({
          error: 'Остаток должен быть неотрицательным числом',
        });
      }

      if (
        el === 'quantity' &&
        (isNaN(+req.body.quantity) || +req.body.quantity < 0)
      ) {
        return res.status(400).json({
          error: 'Количество должно быть неотрицательным числом',
        });
      }
    }
    next();
  };
}

module.exports = validateNumbers;
