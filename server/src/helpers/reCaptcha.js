const querystring = require('querystring');
const https = require('https');

function validate(captchaData, callback) {
  const data = querystring.stringify(captchaData);

  const options = {
    hostname: 'google.com',
    port: 443,
    path: '/recaptcha/api/siteverify',
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Content-Length': data.length,
    },
  };

  const req = https.request(options, (res) => {
    res.setEncoding('utf8');
    res.on('data', (body) => {
      callback(null, JSON.parse(body));
    });
  });

  req.on('error', (error) => {
    callback(error);
  });

  req.write(data);
  req.end();
}
module.exports = {
  validate,
};
