const HoldingsModel = require("../model/HoldingsModel");

const getHoldings = async (req, res) => {
  let allHoldings = await HoldingsModel.find({});
  res.json(allHoldings);
};

module.exports =  getHoldings ;