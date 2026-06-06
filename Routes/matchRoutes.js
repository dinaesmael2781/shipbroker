const express = require('express');
const router = express.Router();

const matchController = require('../Controllers/matchController');

router.get(
    '/api/match/:id',
    matchController.findMatchesForCargo
);
router.get(
    '/api/matches/cargo/:id',
    matchController.getMatchesByCargoId
);

module.exports = router;