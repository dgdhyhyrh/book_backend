const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const {
  getAllRentals,
  deleteRental
} = require("../controllers/rentalController");

router.get("/", auth, admin, getAllRentals);
router.delete("/:id", auth, admin, deleteRental);

module.exports = router;
