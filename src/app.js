const express = require('express');

const corp = require('cors')

const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(corp());

app.use(express.json());

app.use('/api', userRoutes);

module.exports = app;