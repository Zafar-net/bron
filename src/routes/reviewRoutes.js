// routes/reviewRoutes.js
const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

// ✅ Review yaratish — faqat booking egasi yoki admin
router.post(
  "/",
  authMiddleware,
  roleMiddleware("user", "admin"),
  reviewController.createReview
);

// ✅ Barcha reviewlarni olish — faqat admin
router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  reviewController.getAllReviews
);

// ✅ Foydalanuvchining o‘z reviewlari
router.get(
  "/my",
  authMiddleware,
  roleMiddleware("user"),
  reviewController.getMyReviews
);

// ✅ Ustaga berilgan reviewlar — faqat master yoki admin
router.get(
  "/master/:master_id",
  authMiddleware,
  roleMiddleware("admin", "master"),
  reviewController.getReviewsByMaster
);

// ✅ Reviewni yangilash — faqat egasi yoki admin
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("user", "admin"),
  reviewController.updateReview
);

// ✅ Reviewni o‘chirish — faqat egasi yoki admin
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("user", "admin"),
  reviewController.deleteReview
);

module.exports = router;