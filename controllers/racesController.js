const { db } = require('../db');

// get all races
function getRaces(req, res) {
  const query = `SELECT * FROM races`;
  db.all(query, (err, races) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(200).json(races);
  });
}

// get race by id
function getRaceById(req, res) {
  const raceId = req.params.id;
  const query = `SELECT * FROM races WHERE id = ?`;

  db.get(query, [raceId], (err, race) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!race) {
      return res.status(404).json({ error: 'Race not found' });
    }

    res.status(200).json(race);
  });
}

// create new race
function createRace(req, res) {
  const { name, location, date } = req.body;

  if (!name || !location || !date) {
    return res.status(400).json({ error: 'Name, location, and date are required' });
  }

  const query = `INSERT INTO races (name, location, date, status) VALUES (?,?,?,?)`;
  db.run(query, [name, location, date, 'upcoming'], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(201).json({ message: 'Race created successfully' });
  });
}

// update race
function updateRace(req, res) {
  const raceId = req.params.id;
  const { name, location, status, winner, team, laps } = req.body;

  let query = `UPDATE races SET `;
  let params = [];
  let updates = [];

  if (name) {
    updates.push('name = ?');
    params.push(name);
  }
  if (location) {
    updates.push('location = ?');
    params.push(location);
  }
  if (status) {
    updates.push('status = ?');
    params.push(status);
  }
  if (winner) {
    updates.push('winner = ?');
    params.push(winner);
  }
  if (team) {
    updates.push('team = ?');
    params.push(team);
  }
  if (laps) {
    updates.push('laps = ?');
    params.push(laps);
  }

  if (updates.length === 0) {
    return res.status(400).json({ error: 'No fields to update' });
  }

  query += updates.join(', ') + ' WHERE id = ?';
  params.push(raceId);

  db.run(query, params, (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(200).json({ message: 'Race updated successfully' });
  });
}

// delete race
function deleteRace(req, res) {
  const raceId = req.params.id;
  const query = `DELETE FROM races WHERE id = ?`;

  db.run(query, [raceId], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(200).json({ message: 'Race deleted successfully' });
  });
}

module.exports = { getRaces, getRaceById, createRace, updateRace, deleteRace };
