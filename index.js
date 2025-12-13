const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const racesRoutes = require('./routes/racesRoutes');
const driversRoutes = require('./routes/driversRoutes');
const teamsRoutes = require('./routes/teamsRoutes');
const newsRoutes = require('./routes/newsRoutes');
const commentsRoutes = require('./routes/commentsRoutes');

const app = express();

app.use(express.json());

app.use(cors({
  origin: 'http://localhost:8000',
  credentials: true,
  allowedHeaders: ['Content-Type'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));

app.use(cookieParser());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/user', userRoutes);
app.use('/api/v1/races', racesRoutes);
app.use('/api/v1/drivers', driversRoutes);
app.use('/api/v1/teams', teamsRoutes);
app.use('/api/v1/news', newsRoutes);
app.use('/api/v1/comments', commentsRoutes);

module.exports = { app };
