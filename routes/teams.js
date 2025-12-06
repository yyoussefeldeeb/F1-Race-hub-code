const express = require('express');
const router = express.Router();
const { getTeams, getTeamById, createTeam, updateTeam, deleteTeam } = require('../controllers/teamsController');

// get all teams
router.get('/', getTeams);

// get team by id
router.get('/:id', getTeamById);

// create new team
router.post('/', createTeam);

// update team
router.put('/:id', updateTeam);

// delete team
router.delete('/:id', deleteTeam);

module.exports = router;
