const validationRules = {
  colorId: { min: 1, label: 'Id цвета' },
  patternId: { min: 1, label: 'Id узора' },
  pictureId: { min: 1, label: 'Id картинки' },
  price: { min: 0, label: 'Цена' },
  quantity: { min: 1, label: 'Количество' },
};

function validateNumbers(req, res, next) {
  for (const [key, value] of Object.entries(req.body)) {
    if (validationRules[key]) {
      if (value === null || value === undefined) continue;

      const rule = validationRules[key];
      const numberValue = +value;

      if (isNaN(numberValue) || numberValue < rule.min) {
        return res.status(400).json({
          error: `${rule.label} должно быть числом не меньше ${rule.min}`,
        });
      }
    }
  }

  next();
}

module.exports = validateNumbers;
