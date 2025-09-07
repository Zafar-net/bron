const Service = require("../models/Service");

// ✅ Xizmat yaratish
exports.createService = async (req, res) => {
  try {
    const { name, price, duration } = req.body;

    if (!name || !price || !duration) {
      return res.status(400).json({ message: "Barcha maydonlarni to‘ldiring" });
    }

    const service = await Service.create({ name, price, duration });
    res.status(201).json(service);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Barcha xizmatlarni olish
exports.getServices = async (req, res) => {
  try {
    const services = await Service.getAll();
    res.json(services);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ ID bo‘yicha xizmat olish
exports.getServiceById = async (req, res) => {
  try {
    const service = await Service.getById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: "Xizmat topilmadi" });
    }
    res.json(service);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Xizmatni yangilash (qisman)
exports.updateService = async (req, res) => {
  try {
    const { name, price, duration } = req.body;

    const service = await Service.update(req.params.id, { name, price, duration });
    if (!service) {
      return res.status(404).json({ message: "Xizmat topilmadi" });
    }
    res.json(service);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Xizmatni o‘chirish
exports.deleteService = async (req, res) => {
  try {
    const service = await Service.delete(req.params.id);
    if (!service) {
      return res.status(404).json({ message: "Xizmat topilmadi" });
    }
    res.json({ message: "Xizmat o‘chirildi" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};