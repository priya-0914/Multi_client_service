const express = require("express");
const {
  createBooking,
  getUserBookings,
  getProviderBookings,
  updateBookingStatus,
} = require("../controllers/bookingController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createBooking);
router.get("/", protect, getUserBookings);
router.get("/user", protect, getUserBookings);
router.get("/provider", protect, authorizeRoles("provider"), getProviderBookings);
router.put(
  "/:id/status",
  protect,
  authorizeRoles("provider"),
  updateBookingStatus
);

module.exports = router;