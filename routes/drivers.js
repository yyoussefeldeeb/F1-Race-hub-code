const express = require('express');
const router = express.Router();
const { getDrivers, getDriverById, createDriver, updateDriver, deleteDriver } = require('../controllers/driversController');

// get all drivers
router.get('/', getDrivers);

// get driver by id
router.get('/:id', getDriverById);

// create new driver
router.post('/', createDriver);

// update driver
router.put('/:id', updateDriver);

// delete driver
router.delete('/:id', deleteDriver);

module.exports = router;
