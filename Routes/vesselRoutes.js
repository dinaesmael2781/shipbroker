const express = require('express');
const router = express.Router();

const vesselController = require('../Controllers/vesselController');

router.post(
    '/api/vessel',
    vesselController.addVessel
);

router.get(
    '/api/vessel',
    vesselController.getallVessel
);

router.get(
    '/api/vessel/:id',
    vesselController.getVesselbyid
);

module.exports = router;