const { model } = require("mongoose");

const { HoldingsSchema } = require("../schemas/HoldingSchema");

const HoldingModel = new model("Holding", HoldingsSchema);

module.exports = { HoldingModel };