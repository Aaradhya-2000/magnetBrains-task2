const express = require('express');
const app = express();
require('dotenv').config();
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const UserRoute = require('./routes/userRoutes');
const paymentRoute = require('./payment');

const PORT = process.env.PORT || 3333;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

mongoose.connect(process.env.DBCON)
  .then(() => console.log('✅ Connected to Database'))
  .catch(err => console.error('❌ DB Connection Error:', err));

app.use('/user', UserRoute);
app.use('/api/payment', paymentRoute);

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
