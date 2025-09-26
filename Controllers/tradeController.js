import Trade from "../Models/TradeModel.js";

// Add trade
export const addTrade = async (req, res) => {
  try {
    console.log(req.user.id);
    const trade = new Trade({ ...req.body, userId: req.user.id });
    await trade.save();
    res.status(201).json(trade);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all trades
export const getTrades = async (req, res) => {
  try {
    const trades = await Trade.find({ userId: req.user.id }).sort({
      date: -1,
    });
    console.log({ trades });
    res.json(trades);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
