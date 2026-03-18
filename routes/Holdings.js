
const express = require("express");
const   getHoldings  = require("../controllers/HoldingsControllers");

const holdingsRouter = express.Router();

holdingsRouter.get("/allHoldings", getHoldings);


module.exports = holdingsRouter;