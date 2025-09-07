function roleMiddleware(...roles) {
    return (req, res, next) => {
      // ✅ Token yoki foydalanuvchi ma'lumotlari yo‘qligini tekshirish
      if (!req.user || !req.user.role) {
        return res.status(401).json({ message: "Token yoki rol topilmadi" });
      }
  
      // ✅ Ruxsat berilgan rollar ro‘yxatida bormi?
      if (!roles.includes(req.user.role)) {
        return res.status(403).json({ message: "Sizga ruxsat yo‘q" });
      }
  
      next();
    };
  }
  
  module.exports = roleMiddleware;  