const sqlite3 = require('sqlite3');
const db = new sqlite3.Database('f1racehub.db');

const createUserTable = `CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT UNIQUE,
  password TEXT,
  isAdmin INTEGER DEFAULT 0
)`;

const createRaceTable = `CREATE TABLE IF NOT EXISTS races (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  location TEXT,
  circuit TEXT,
  date TEXT,
  status TEXT,
  winner TEXT,
  team TEXT,
  laps INTEGER
)`;


const createDriverTable = `CREATE TABLE IF NOT EXISTS drivers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  team TEXT,
  biography TEXT,
  season_points INTEGER DEFAULT 0,
  season_wins INTEGER DEFAULT 0,
  season_podiums INTEGER DEFAULT 0,
  career_races INTEGER DEFAULT 0,
  career_wins INTEGER DEFAULT 0,
  career_championships INTEGER DEFAULT 0
)`;

const createTeamTable = `CREATE TABLE IF NOT EXISTS teams (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  origin TEXT,
  points INTEGER DEFAULT 0,
  wins INTEGER DEFAULT 0,
  podiums INTEGER DEFAULT 0
)`;

const createFavoritesTable = `CREATE TABLE IF NOT EXISTS user_favorites (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  driver_id INTEGER,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (driver_id) REFERENCES drivers(id)
)`;

const createNewsTable = `CREATE TABLE IF NOT EXISTS news (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  content TEXT,
  author TEXT,
  createdAt TEXT
)`;

const createCommentsTable = `CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  newsId INTEGER,
  userId INTEGER,
  comment TEXT,
  createdAt TEXT,
  FOREIGN KEY (newsId) REFERENCES news(id),
  FOREIGN KEY (userId) REFERENCES users(id)
)`;

const createFavoriteTeamsTable = `CREATE TABLE IF NOT EXISTS favorite_teams (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  team_id INTEGER,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (team_id) REFERENCES teams(id)
)`;

module.exports = {
  db,
  createUserTable,
  createRaceTable,
  createDriverTable,
  createTeamTable,
  createFavoritesTable,
  createNewsTable,
  createCommentsTable,
  createFavoriteTeamsTable
};
