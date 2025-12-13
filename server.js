const { app } = require('./index');
const { db, createUserTable, createRaceTable, createDriverTable, createTeamTable, createFavoritesTable, createNewsTable, createCommentsTable, createFavoriteTeamsTable } = require('./db');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

// initialize db tables
db.serialize(() => {
  db.run(createUserTable, (err) => {
    if (err) console.error('Error creating users table:', err.message);
  });

  db.run(createRaceTable, (err) => {
    if (err) console.error('Error creating races table:', err.message);
  });

  db.run(createDriverTable, (err) => {
    if (err) console.error('Error creating drivers table:', err.message);
  });

  db.run(createTeamTable, (err) => {
    if (err) console.error('Error creating teams table:', err.message);
  });

  db.run(createFavoritesTable, (err) => {
    if (err) console.error('Error creating favorites table:', err.message);
  });

  db.run(createNewsTable, (err) => {
    if (err) console.error('Error creating news table:', err.message);
  });

  db.run(createCommentsTable, (err) => {
    if (err) console.error('Error creating comments table:', err.message);
  });

  db.run(createFavoriteTeamsTable, (err) => {
    if (err) console.error('Error creating favorite_teams table:', err.message);
  });

  // insert data if tables empty
  db.get('SELECT COUNT(*) as count FROM drivers', (err, row) => {
    if (row.count === 0) {
      const drivers = [
        ['Max Verstappen', 'Red Bull Racing', 'Dutch racing driver', 575, 15, 18, 250, 50, 3],
        ['Lewis Hamilton', 'Mercedes', 'British racing driver', 450, 10, 15, 350, 103, 7],
        ['Carlos Sainz', 'Ferrari', 'Spanish racing driver', 380, 5, 12, 280, 5, 0],
        ['Charles Leclerc', 'Ferrari', 'Monegasque racing driver', 410, 8, 14, 120, 5, 0],
        ['Lando Norris', 'McLaren', 'British racing driver', 320, 3, 9, 95, 0, 0]
      ];

      drivers.forEach(driver => {
        const query = `INSERT INTO drivers (name, team, biography, season_points, season_wins, season_podiums, career_races, career_wins, career_championships) VALUES (?,?,?,?,?,?,?,?,?)`;
        db.run(query, driver);
      });
    }
  });

  db.get('SELECT COUNT(*) as count FROM races', (err, row) => {
    if (row.count === 0) {
      try {
        const racesData = JSON.parse(fs.readFileSync(path.join(__dirname, 'models', 'races.json'), 'utf-8'));
        racesData.forEach(race => {
          const query = `INSERT INTO races (name, location, circuit, date, status, winner, team, laps) VALUES (?,?,?,?,?,?,?,?)`;
          db.run(query, [race.name, race.location, race.circuit, race.date, race.status, race.winner, race.team, race.laps]);
        });
      } catch (e) {
        console.error('Error loading races:', e.message);
      }
    }
  });

  db.get('SELECT COUNT(*) as count FROM teams', (err, row) => {
    if (row.count === 0) {
      const teams = [
        ['Red Bull Racing', 'Austria', 600, 18, 25],
        ['Mercedes', 'Germany', 500, 12, 22],
        ['Ferrari', 'Italy', 450, 8, 18],
        ['McLaren', 'United Kingdom', 350, 3, 12],
        ['Aston Martin', 'United Kingdom', 280, 1, 8]
      ];

      teams.forEach(team => {
        const query = `INSERT INTO teams (name, origin, points, wins, podiums) VALUES (?,?,?,?,?)`;
        db.run(query, team);
      });
    }
  });

  db.get('SELECT COUNT(*) as count FROM news', (err, row) => {
    if (row.count === 0) {
      const news = [
        ['Verstappen wins historic title', 'Max Verstappen has secured his third consecutive championship with a dominant performance', 'F1 Staff', new Date().toISOString()],
        ['Ferrari announces driver lineup', 'Ferrari has confirmed its driver lineup for the upcoming season', 'F1 Staff', new Date().toISOString()],
        ['New circuit approved for 2025', 'A new Formula 1 circuit has been approved and will join the calendar next season', 'F1 Staff', new Date().toISOString()]
      ];

      news.forEach(article => {
        const query = `INSERT INTO news (title, content, author, createdAt) VALUES (?,?,?,?)`;
        db.run(query, article);
      });
    }
  });
});

// start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
