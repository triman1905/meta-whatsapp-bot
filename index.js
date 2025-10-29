require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.json());

// WhatsApp Webhook endpoint (Meta will POST here)
app.post('/webhook', (req, res) => {
  // Handle incoming WhatsApp webhook notifications here
  console.log('Received webhook:', req.body);
  res.sendStatus(200); // Always respond with 200 to Meta
});

// Basic root endpoint for easy server test
app.get('/', (req, res) => {
  res.send('Meta WhatsApp API Bot Running!');
});

// Example: Import and use test utils and commands
const whatsappApi = require('./utils/whatsAppApi');
const hello = require('./commands/hello');
console.log(whatsappApi.testFunc());
console.log(hello.handle());

app.listen(process.env.PORT || 3000, () => {
  console.log('Server started on port ' + (process.env.PORT || 3000));
});
