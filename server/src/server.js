const app = require('./express.js')();
const router = require('./router.js');

// Connect all our routes to our app
app.use('/', router);

const PORT = process.env.PORT || 80;

app.listen(PORT, () => {
  console.info(`App listening on port ${PORT}`);
});
