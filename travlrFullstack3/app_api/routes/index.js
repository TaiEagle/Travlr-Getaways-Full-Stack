const express = require('express')
const router = express.Router();

const tripsController = require('../controllers/trips')
const authController = require('../controllers/authentication')


router.route("/trips").get(tripsController.tripsList).post(authController.authenticateJWT, tripsController.tripsAddTrip);

router.route("/trips/:tripCode").get(tripsController.tripsFindByCode).put(authController.authenticateJWT, tripsController.tripsUpdateTrip);


router.route("/register").post(authController.register)
router.route("/login").post(authController.login);

module.exports = router;