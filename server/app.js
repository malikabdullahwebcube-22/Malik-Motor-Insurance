const express = require('express');
const cors = require('cors');
const inquiryRoutes = require('./routes/inquiries');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Malik Motor Insurance API',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/inquiries', inquiryRoutes);

module.exports = app;
