// controllers/reviewController.js
const Review = require("../models/Review");
const Booking = require("../models/Booking");

// ✅ Yangi sharh yaratish (faqat booking egasi yoki admin)
exports.createReview = async (req, res) => {
  try {
    const { booking_id, rating, comment } = req.body;

    // Booking mavjudligini tekshiramiz
    const booking = await Booking.getById(booking_id);
    if (!booking) {
      return res.status(404).json({ message: "Booking topilmadi" });
    }

    // Faqat booking egasi yoki admin qo‘sha oladi
    if (req.user.role !== "admin" && booking.user_id !== req.user.id) {
      return res.status(403).json({ message: "Siz ushbu booking uchun sharh qoldira olmaysiz" });
    }

    // Bir booking uchun faqat bitta sharh bo‘lishi kerak
    const existingReview = await Review.getByBooking(booking_id);
    if (existingReview) {
      return res.status(400).json({ message: "Bu booking uchun sharh allaqachon mavjud" });
    }

    const review = await Review.create(booking_id, rating, comment);
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: "Sharh yaratishda xatolik", error: error.message });
  }
};

// ✅ Admin → barcha sharhlarni ko‘rish
exports.getAllReviews = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Ruxsat yo‘q" });
    }
    const reviews = await Review.getAll();
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Sharhlarni olishda xatolik", error: error.message });
  }
};

// ✅ User → o‘z sharhlarini ko‘rish
exports.getMyReviews = async (req, res) => {
  try {
    const reviews = await Review.getByUser(req.user.id);
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Sharhlarni olishda xatolik", error: error.message });
  }
};

// ✅ Master → o‘z buyurtmalaridagi sharhlarni ko‘rish
exports.getReviewsByMaster = async (req, res) => {
  try {
    const { master_id } = req.params;

    // Faqat o‘zi yoki admin ko‘ra oladi
    if (req.user.role !== "admin" && req.user.id !== parseInt(master_id)) {
      return res.status(403).json({ message: "Siz boshqa ustaning sharhlarini ko‘ra olmaysiz" });
    }

    const reviews = await Review.getByMaster(master_id);
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: "Sharhlarni olishda xatolik", error: error.message });
  }
};

// ✅ Sharhni yangilash (faqat egasi yoki admin)
exports.updateReview = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, comment } = req.body;

    const review = await Review.getById(id);
    if (!review) {
      return res.status(404).json({ message: "Sharh topilmadi" });
    }

    if (req.user.role !== "admin" && review.user_id !== req.user.id) {
      return res.status(403).json({ message: "Siz ushbu sharhni yangilay olmaysiz" });
    }

    const updated = await Review.update(id, rating, comment);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Sharh yangilashda xatolik", error: error.message });
  }
};

// ✅ Sharhni o‘chirish (faqat egasi yoki admin)
exports.deleteReview = async (req, res) => {
  try {
    const { id } = req.params;

    const review = await Review.getById(id);
    if (!review) {
      return res.status(404).json({ message: "Sharh topilmadi" });
    }

    if (req.user.role !== "admin" && review.user_id !== req.user.id) {
      return res.status(403).json({ message: "Siz ushbu sharhni o‘chira olmaysiz" });
    }

    await Review.delete(id);
    res.json({ message: "Sharh o‘chirildi" });
  } catch (error) {
    res.status(500).json({ message: "Sharh o‘chirishda xatolik", error: error.message });
  }
};