const mongoose = require("mongoose");


const rentalSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
    rentedAt: { type: Date, default: Date.now },
    dueDate: { type: Date, default: () => new Date(Date.now() + 7*24*60*60*1000) }, // 7 days
    returned: { type: Boolean, default: false },
    fine: { type: Number, default: 0 }
  },
  { timestamps: true }
);


module.exports = mongoose.model("Rental", rentalSchema);


