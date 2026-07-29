const express = require('express');
const router = express.Router();

// api call
const tripsController = require("../controllers/trips");

// creating route for all list
router.route("/trips").get(tripsController.tripList);

// GET METHOD for ID - requires parameter 
router 
    .route("/trips/:tripCode").get(tripsController.tripListById);

module.exports = router;