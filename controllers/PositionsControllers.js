

const getPosition = async (req, res) => {
  let allPositions = await PositionsModel.find({});
  res.json(allPositions);
}

module.exports = getPosition;