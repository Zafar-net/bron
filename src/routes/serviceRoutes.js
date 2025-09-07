const express = require("express");
const { body, param } = require("express-validator");
const {
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService
} = require("../controllers/serviceController");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const validate = require("../middlewares/validate");

const router = express.Router();

// ✅ Create Service (faqat admin)
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  [
    body("name").notEmpty().withMessage("Xizmat nomi kiritilishi shart"),
    body("price").isNumeric().withMessage("Narx raqam bo‘lishi kerak"),
    body("duration").isInt({ min: 1 }).withMessage("Davomiylik minutlarda kiritilishi kerak")
  ],
  validate,
  createService
);

// ✅ Get all services
router.get("/", getServices);

// ✅ Get service by ID
router.get(
  "/:id",
  [param("id").isInt().withMessage("ID noto‘g‘ri formatda")],
  validate,
  getServiceById
);

// ✅ Update Service (faqat admin)
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  [
    param("id").isInt().withMessage("ID noto‘g‘ri formatda"),
    body("name").optional().notEmpty().withMessage("Xizmat nomi bo‘sh bo‘lishi mumkin emas"),
    body("price").optional().isNumeric().withMessage("Narx raqam bo‘lishi kerak"),
    body("duration").optional().isInt({ min: 1 }).withMessage("Davomiylik minutlarda bo‘lishi kerak")
  ],
  validate,
  updateService
);

// ✅ Delete Service (faqat admin)
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  [param("id").isInt().withMessage("ID noto‘g‘ri formatda")],
  validate,
  deleteService
);

module.exports = router;