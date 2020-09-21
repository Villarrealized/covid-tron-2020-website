// Nodemailer
const nodemailer = require('nodemailer');
const sgTransport = require('nodemailer-sendgrid-transport');

const mailerOptions = {
  auth: {
    api_user: process.env.MAIL_USER,
    api_key: process.env.MAIL_PASSWORD,
  },
};

// create a handle to our mail transport service
const mailer = nodemailer.createTransport(sgTransport(mailerOptions));
// verify email connection configuration
mailer.verify((error) => {
  if (error) {
    console.error(error, 'There was a problem setting up the email relay service');
  }
});

module.exports = mailer;
