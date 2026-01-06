const Rental = require("../models/Rental");
const Book = require("../models/Book");

// ADMIN – VIEW ALL RENTALS
exports.getAllRentals = async (req, res) => {
  const rentals = await Rental.find()
    .populate("userId", "name email")
    .populate("bookId", "title");

  res.json(rentals);
};

// ADMIN – FORCE REMOVE / RETURN RENTAL
exports.deleteRental = async (req, res) => {
  const rental = await Rental.findById(req.params.id);
  if (!rental) return res.status(404).json({ message: "Rental not found" });

  // Restore stock if not returned
  if (!rental.returned) {
    const book = await Book.findById(rental.bookId);
    if (book) {
      book.stock++;
      await book.save();
    }
  }

  await rental.deleteOne();
  res.json({ ok: true });
};
