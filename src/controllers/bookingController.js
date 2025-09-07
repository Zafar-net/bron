const Booking = require("../models/Booking");

// ✅ Yangi booking yaratish (User yoki Admin)
exports.createBooking = async (req, res) => {
  try {
    const { master_id, service_id, date, time } = req.body;

    // Admin bo‘lsa → user_id body’dan olinadi, user bo‘lsa → token’dan
    const user_id = req.user.role === "admin" ? req.body.user_id : req.user.id;

    // Majburiy maydonlarni tekshirish
    if (!user_id || !master_id || !service_id || !date || !time) {
      return res.status(400).json({ message: "Barcha maydonlarni to‘ldiring" });
    }

    const booking = await Booking.create(user_id, master_id, service_id, date, time);
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Barcha bookinglarni olish (faqat ADMIN)
exports.getAllBookings = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Ruxsat yo‘q" });
    }
    const bookings = await Booking.getAll();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Foydalanuvchi o‘z bookinglarini ko‘radi
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.getByUser(req.user.id);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Ustaga biriktirilgan bookinglarni olish
exports.getBookingsByMaster = async (req, res) => {
  try {
    const { master_id } = req.params;

    // Admin yoki master bo‘lishi kerak
    if (req.user.role !== "admin" && req.user.role !== "master") {
      return res.status(403).json({ message: "Ruxsat yo‘q" });
    }

    // Agar master bo‘lsa → faqat o‘z bookinglarini ko‘radi
    if (req.user.role === "master" && req.user.id !== parseInt(master_id)) {
      return res.status(403).json({ message: "Faqat o‘zingizga biriktirilgan bookinglarni ko‘ra olasiz" });
    }

    const bookings = await Booking.getByMaster(master_id);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Booking statusini yangilash (faqat ADMIN)
exports.updateBookingStatus = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Ruxsat yo‘q" });
    }

    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ message: "Status kiritilmadi" });
    }

    const booking = await Booking.updateStatus(req.params.id, status);
    if (!booking) {
      return res.status(404).json({ message: "Booking topilmadi" });
    }

    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Bookingni o‘chirish (ADMIN yoki booking egasi)
exports.deleteBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;

    if (req.user.role !== "admin") {
      const myBookings = await Booking.getByUser(req.user.id);
      const exists = myBookings.find((b) => b.id == bookingId);
      if (!exists) {
        return res.status(403).json({ message: "Siz bu bookingni o‘chira olmaysiz" });
      }
    }

    const deleted = await Booking.delete(bookingId);
    if (!deleted) {
      return res.status(404).json({ message: "Booking topilmadi" });
    }

    res.json({ message: "Booking muvaffaqiyatli o‘chirildi" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};