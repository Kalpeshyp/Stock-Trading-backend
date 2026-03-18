const express = require("express");
const creteOrders = require("../controllers/OrdersControllers");
const ordersRouter = express.Router();

ordersRouter.post("/newOrder", creteOrders);
module.exports = ordersRouter;