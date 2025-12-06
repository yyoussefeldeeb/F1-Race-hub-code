const { app } = require('./index');
const { db, createUserTable, createRaceTable, createDriverTable, createTeamTable, createFavoritesTable } = require('./db');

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
      const races = [
        ['Bahrain Grand Prix', 'Bahrain', '2024-03-02', 'completed', 'Max Verstappen', 'Red Bull Racing', 57],
        ['Saudi Arabian Grand Prix', 'Saudi Arabia', '2024-03-09', 'completed', 'Lewis Hamilton', 'Mercedes', 50],
        ['Australian Grand Prix', 'Australia', '2024-03-24', 'completed', 'Charles Leclerc', 'Ferrari', 58],
        ['Japanese Grand Prix', 'Japan', '2024-04-07', 'upcoming', null, null, null],
        ['Chinese Grand Prix', 'China', '2024-04-21', 'upcoming', null, null, null],
        ['Miami Grand Prix', 'USA', '2024-05-05', 'upcoming', null, null, null]
      ];

      races.forEach(race => {
        const query = `INSERT INTO races (name, location, date, status, winner, team, laps) VALUES (?,?,?,?,?,?,?)`;
        db.run(query, race);
      });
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
});

// start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
