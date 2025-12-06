const express = require('express');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const racesRoutes = require('./routes/races');
const driversRoutes = require('./routes/drivers');
const teamsRoutes = require('./routes/teams');

const app = express();

app.use(helmet());

app.use(express.json());

app.use(cookieParser());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/user', userRoutes);
app.use('/api/v1/races', racesRoutes);
app.use('/api/v1/drivers', driversRoutes);
app.use('/api/v1/teams', teamsRoutes);

module.exports = { app };
