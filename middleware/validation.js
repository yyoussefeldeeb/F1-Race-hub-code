// validation middleware - checking if data is correct

function validateUser(req, res, next) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.json({ error: 'Email and password required' });
  }
  next();
}

function validateRace(req, res, next) {
  const { name, location } = req.body;
  if (!name || !location) {
    return res.json({ error: 'Name and location required' });
  }
  next();
}

module.exports = { validateUser, validateRace };
