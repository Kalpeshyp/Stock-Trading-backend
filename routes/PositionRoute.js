const express = require("express");
const getPosition = require("../controllers/PositionsControllers");
const positionRoute = express.Router();

positionRoute.get("/allpositions", getPosition);

module.exports = positionRoute;