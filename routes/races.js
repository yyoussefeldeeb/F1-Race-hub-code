const express = require('express');
const router = express.Router();
const { getRaces, getRaceById, createRace, updateRace, deleteRace } = require('../controllers/racesController');

// get all races
router.get('/', getRaces);

// get race by id
router.get('/:id', getRaceById);

// create new race
router.post('/', createRace);

// update race
router.put('/:id', updateRace);

// delete race
router.delete('/:id', deleteRace);

module.exports = router;
