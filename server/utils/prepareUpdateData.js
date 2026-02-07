function prepareUpdateData(obj) {
  if (!obj || typeof obj !== 'object') return obj;

  return Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== undefined),
  );
}

module.exports = prepareUpdateData;
