const { db } = require('../db');

// get all drivers
function getDrivers(req, res) {
  const query = `SELECT * FROM drivers`;
  db.all(query, (err, drivers) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(200).json(drivers);
  });
}

// get driver by id
function getDriverById(req, res) {
  const driverId = req.params.id;
  const query = `SELECT * FROM drivers WHERE id = ?`;

  db.get(query, [driverId], (err, driver) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!driver) {
      return res.status(404).json({ error: 'Driver not found' });
    }

    res.status(200).json(driver);
  });
}

// create new driver
function createDriver(req, res) {
  const { name, team, biography } = req.body;

  if (!name || !team || !biography) {
    return res.status(400).json({ error: 'Name, team, and biography are required' });
  }

  const query = `INSERT INTO drivers (name, team, biography) VALUES (?,?,?)`;
  db.run(query, [name, team, biography], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(201).json({ message: 'Driver created successfully' });
  });
}

// update driver info
function updateDriver(req, res) {
  const driverId = req.params.id;
  const { name, team, biography } = req.body;

  let query = `UPDATE drivers SET `;
  let params = [];
  let updates = [];

  if (name) {
    updates.push('name = ?');
    params.push(name);
  }
  if (team) {
    updates.push('team = ?');
    params.push(team);
  }
  if (biography) {
    updates.push('biography = ?');
    params.push(biography);
  }

  if (updates.length === 0) {
    return res.status(400).json({ error: 'No fields to update' });
  }

  query += updates.join(', ') + ' WHERE id = ?';
  params.push(driverId);

  db.run(query, params, (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(200).json({ message: 'Driver updated successfully' });
  });
}

// delete driver
function deleteDriver(req, res) {
  const driverId = req.params.id;
  const query = `DELETE FROM drivers WHERE id = ?`;

  db.run(query, [driverId], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(200).json({ message: 'Driver deleted successfully' });
  });
}

module.exports = { getDrivers, getDriverById, createDriver, updateDriver, deleteDriver };
