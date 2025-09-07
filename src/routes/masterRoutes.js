const express = require("express");
const {
  createMaster,
  getMasters,
  getMasterById,
  updateMaster,
  deleteMaster
} = require("../controllers/masterController");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");

const router = express.Router();

// ✅ Master yaratish (faqat admin)
router.post("/", authMiddleware, roleMiddleware("admin"), createMaster);

// ✅ Barcha masterlarni olish (admin va user)
router.get("/", authMiddleware, roleMiddleware("admin", "user"), getMasters);

// ✅ ID bo‘yicha master olish (admin va user)
router.get("/:id", authMiddleware, roleMiddleware("admin", "user"), getMasterById);

// ✅ Master yangilash (faqat admin)
router.put("/:id", authMiddleware, roleMiddleware("admin"), updateMaster);

// ✅ Master o‘chirish (faqat admin)
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteMaster);

module.exports = router;