const router = require('express').Router();
const reCaptcha = require('../helpers/reCaptcha');
const mailer = require('../helpers/mailer');

router.post('/', (req, res) => {
  // prepare the data to send to google to validate the form
  const captchaData = {
    secret: process.env.RECAPTCHA_SECRET,
    response: req.body.recaptcha,
  };
  // validate the captcha before sending mail
  reCaptcha.validate(captchaData, (error, data) => {
    if (error) {
      console.error(error);
      res.status(400).send();
      return;
    }

    if (!data.success) {
      res.status(400).send('invalid captcha');
      return;
    }

    const email = {
      from: `${req.body.name} <${req.body.email}>`,
      to: `Ex Nihilo Studios <${process.env.CONTACT_EMAIL}>`,
      subject: 'Contact Form | COVIDTron 2020',
      text: `FROM: ${req.body.name} \nMESSAGE: ${req.body.message}`,
      html: `<b>FROM:</b> ${req.body.name} <br><b>MESSAGE:</b> ${req.body.message}`,
    };

    console.log(email);

    // send mail
    mailer.sendMail(email, (err) => {
      if (err) {
        console.error(err);
        res.status(500).send();
        return;
      }

      console.info(`Contact form message successfully sent by ${req.body.name} <${req.body.email}>.`);
      res.status(200).send();
    });
  });
});

module.exports = router;
