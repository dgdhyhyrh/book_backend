const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  getProfile,
  updateProfile,
  toggleLike,
  toggleRent
} = require("../controllers/userController");

router.get("/profile", auth, getProfile);
router.put("/profile", auth, updateProfile);
router.post("/like/:bookId", auth, toggleLike);
router.post("/rent/:bookId", auth, toggleRent);

module.exports = router;
