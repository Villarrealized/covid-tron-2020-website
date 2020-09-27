const router = require('express').Router();

// Controllers
const main = require('./controllers/main.js');
const contact = require('./controllers/contact.js');

// Hook up routes to controllers
router.use('/', main);

router.use('/contact', contact);

// send 404 error message for all other routes
router.get('*', (req, res) => {
  console.error(`404 - No endpoint found for ${req.path}`);
  // TODO: Send styled 404 page
  res.status(404).send({ status: '404', message: 'endpoint not found' });
});

module.exports = router;
