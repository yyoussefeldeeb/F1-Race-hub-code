const { db } = require('../db');

// get user profile
function getUser(req, res) {
  const userId = req.userId;

  if (!userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const query = `SELECT id, name, email, isAdmin FROM users WHERE id = ?`;
  db.get(query, [userId], (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // get favorite drivers
    const favQuery = `SELECT driver_id FROM user_favorites WHERE user_id = ?`;
    db.all(favQuery, [userId], (err, favorites) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }

      const favList = favorites.map(f => f.driver_id);
      
      // get favorite teams
      const teamQuery = `SELECT team_id FROM favorite_teams WHERE user_id = ?`;
      db.all(teamQuery, [userId], (err, favoriteTeams) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }

        const favTeamList = favoriteTeams.map(t => t.team_id);
        res.status(200).json({
          id: user.id,
          name: user.name,
          email: user.email,
          isAdmin: user.isAdmin,
          favorites: favList,
          favoriteTeams: favTeamList
        });
      });
    });
  });
}

// update user profile
function updateUser(req, res) {
  const userId = req.cookies.userId;
  const { name, email } = req.body;

  if (!userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const query = `UPDATE users SET name = ?, email = ? WHERE id = ?`;
  db.run(query, [name || null, email || null, userId], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(200).json({ message: 'User updated successfully' });
  });
}

// delete user
function deleteUser(req, res) {
  const userId = req.cookies.userId;

  if (!userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const query = `DELETE FROM users WHERE id = ?`;
  db.run(query, [userId], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.clearCookie('userId');
    res.status(200).json({ message: 'User deleted successfully' });
  });
}

// add favorite driver
function addFavorite(req, res) {
  const userId = req.userId;
  const driverId = req.params.id;

  if (!userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const query = `INSERT INTO user_favorites (user_id, driver_id) VALUES (?,?)`;
  db.run(query, [userId, driverId], (err) => {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(400).json({ error: 'Driver already in favorites' });
      }
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(200).json({ message: 'Driver added to favorites', driverId: driverId });
  });
}

// remove favorite driver
function removeFavorite(req, res) {
  const userId = req.userId;
  const driverId = req.params.id;

  if (!userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const query = `DELETE FROM user_favorites WHERE user_id = ? AND driver_id = ?`;
  db.run(query, [userId, driverId], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(200).json({ message: 'Driver removed from favorites' });
  });
}

// add favorite team
function addFavoriteTeam(req, res) {
  const userId = req.userId;
  const teamId = req.params.id;

  if (!userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const query = `INSERT INTO favorite_teams (user_id, team_id) VALUES (?,?)`;
  db.run(query, [userId, teamId], (err) => {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(400).json({ error: 'Team already in favorites' });
      }
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(200).json({ message: 'Team added to favorites', teamId: teamId });
  });
}

// remove favorite team
function removeFavoriteTeam(req, res) {
  const userId = req.userId;
  const teamId = req.params.id;

  if (!userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const query = `DELETE FROM favorite_teams WHERE user_id = ? AND team_id = ?`;
  db.run(query, [userId, teamId], (err) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    res.status(200).json({ message: 'Team removed from favorites' });
  });
}

module.exports = { getUser, updateUser, deleteUser, addFavorite, removeFavorite, addFavoriteTeam, removeFavoriteTeam };
