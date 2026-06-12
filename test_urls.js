const https = require('https');

const url = 'https://res.cloudinary.com/dd6qs8ate/image/upload/f_auto,q_auto,w_100,c_limit/v1779132233/logobattery_er6ypl.jpg';
const rawUrl = 'https://res.cloudinary.com/dd6qs8ate/image/upload/q_auto/f_auto/v1779132233/logobattery_er6ypl.jpg';

https.get(url, (res) => {
  console.log('Optimized URL Status Code:', res.statusCode);
}).on('error', (e) => {
  console.error('Error fetching optimized:', e);
});

https.get(rawUrl, (res) => {
  console.log('Raw URL Status Code:', res.statusCode);
}).on('error', (e) => {
  console.error('Error fetching raw:', e);
});
