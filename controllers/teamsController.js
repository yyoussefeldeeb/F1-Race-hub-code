const { db } = require('../db');

// get all teams
function getTeams(req, res) {
  const query = `SELECT * FROM teams`;
  db.all(query, (err, teams) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(200).json(teams);
  });
}

// get team by id
function getTeamById(req, res) {
  const teamId = req.params.id;
  const query = `SELECT * FROM teams WHERE id = ?`;

  db.get(query, [teamId], (err, team) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!team) {
      return res.status(404).json({ error: 'Team not found' });
    }

    res.status(200).json(team);
  });
}

// create new team
function createTeam(req, res) {
  const { name, origin } = req.body;

  if (!name || !origin) {
    return res.status(400).json({ error: 'Name and origin are required' });
  }

  const query = `INSERT INTO teams (name, origin) VALUES (?,?)`;
  db.run(query, [name, origin], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(201).json({ message: 'Team created successfully' });
  });
}

// update team
function updateTeam(req, res) {
  const teamId = req.params.id;
  const { name, origin } = req.body;

  let query = `UPDATE teams SET `;
  let params = [];
  let updates = [];

  if (name) {
    updates.push('name = ?');
    params.push(name);
  }
  if (origin) {
    updates.push('origin = ?');
    params.push(origin);
  }

  if (updates.length === 0) {
    return res.status(400).json({ error: 'No fields to update' });
  }

  query += updates.join(', ') + ' WHERE id = ?';
  params.push(teamId);

  db.run(query, params, (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(200).json({ message: 'Team updated successfully' });
  });
}

// delete team
function deleteTeam(req, res) {
  const teamId = req.params.id;
  const query = `DELETE FROM teams WHERE id = ?`;

  db.run(query, [teamId], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(200).json({ message: 'Team deleted successfully' });
  });
}

module.exports = { getTeams, getTeamById, createTeam, updateTeam, deleteTeam };
