const fs = require('fs');
const path = require('path');

module.exports = (req, res, next) => {
  const log = `${req.method} | ${req.originalUrl} | ${new Date().toISOString()}\n`;
  fs.appendFileSync(path.join(__dirname, '../logs.txt'), log);
  next();
};
