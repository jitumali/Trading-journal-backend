import mongoose from "mongoose";

const tradeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: { type: Date, required: true },
    instrument: { type: String, required: true },
    type: { type: String, enum: ["Buy", "Sell"], required: true },
    quantity: { type: Number, required: true },
    entryPrice: { type: Number, required: true },
    exitPrice: { type: Number },
    stopLoss: { type: Number },
    target: { type: Number },
    strategyId: { type: mongoose.Schema.Types.ObjectId, ref: "Strategy" },
    notes: { type: String },
    pnl: { type: Number },
    strike: { type: String },
  },
  { timestamps: true }
);

tradeSchema.pre("save", function (next) {
  if (this.exitPrice && this.entryPrice) {
    this.pnl =
      (this.exitPrice - this.entryPrice) *
      this.quantity *
      (this.type === "BUY" ? 1 : -1);
  }
  next();
});

export default mongoose.model("Trade", tradeSchema);
