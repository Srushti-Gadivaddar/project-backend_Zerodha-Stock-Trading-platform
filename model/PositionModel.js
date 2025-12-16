const { model } = require("mongoose");

const { PositionsSchema } = require("../schemas/PositionSchema");
const PositionsModel = new model("Position", PositionsSchema);


module.exports = { PositionsModel };