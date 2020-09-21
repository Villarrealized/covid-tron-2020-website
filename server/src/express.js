const express = require('express');

const app = express();
const bodyParser = require('body-parser');
const methodOverride = require('method-override');

module.exports = function init() {
  app.set('views', 'src/views');
  app.set('view engine', 'ejs');

  // used by express to parse urlencoded request bodies into req.body
  // parse application/x-www-form-urlencoded
  app.use(bodyParser.urlencoded({ extended: true }));

  // parse application/json
  app.use(bodyParser.json());
  app.use(methodOverride());
  app.use(express.static('src/public'));

  return app;
};
