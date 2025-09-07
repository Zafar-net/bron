const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const bookingController = require("../controllers/bookingController");

// ✅ Yangi booking yaratish
// User → faqat o‘zi uchun
// Admin → istalgan user uchun
router.post(
  "/",
  authMiddleware,
  roleMiddleware("user", "admin"),
  bookingController.createBooking
);

// ✅ Admin → barcha bookinglarni ko‘rish
router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  bookingController.getAllBookings
);

// ✅ User → o‘z bookinglarini ko‘rish
router.get(
  "/my",
  authMiddleware,
  roleMiddleware("user"),
  bookingController.getMyBookings
);

// ✅ Master → o‘z buyurtmalarini ko‘rish
router.get(
  "/master/:master_id",
  authMiddleware,
  roleMiddleware("admin", "master"),
  bookingController.getBookingsByMaster
);

// ✅ Booking statusini yangilash (faqat admin)
router.put(
  "/:id/status",
  authMiddleware,
  roleMiddleware("admin"),
  bookingController.updateBookingStatus
);

// ✅ Bookingni o‘chirish (admin yoki egasi)
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin", "user"),
  bookingController.deleteBooking
);

module.exports = router;