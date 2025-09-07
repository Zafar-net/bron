const Master = require("../models/Master");

// ✅ Master yaratish
exports.createMaster = async (req, res) => {
  try {
    const { user_id, gender, speciality } = req.body;

    if (!user_id || !gender || !speciality) {
      return res.status(400).json({ message: "Barcha maydonlarni to‘ldiring" });
    }

    const newMaster = await Master.create({ user_id, gender, speciality });
    res.status(201).json(newMaster);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server xatosi" });
  }
};

// ✅ Barcha masterlarni olish
exports.getMasters = async (req, res) => {
  try {
    const masters = await Master.findAll();
    res.json(masters);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server xatosi" });
  }
};

// ✅ ID bo‘yicha olish
exports.getMasterById = async (req, res) => {
  try {
    const master = await Master.findById(req.params.id);
    if (!master) {
      return res.status(404).json({ message: "Master topilmadi" });
    }
    res.json(master);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server xatosi" });
  }
};

// ✅ Yangilash
exports.updateMaster = async (req, res) => {
  try {
    const { user_id, gender, speciality } = req.body;
    if (!user_id || !gender || !speciality) {
      return res.status(400).json({ message: "Barcha maydonlarni to‘ldiring" });
    }

    const updatedMaster = await Master.update(req.params.id, { user_id, gender, speciality });
    if (!updatedMaster) {
      return res.status(404).json({ message: "Master topilmadi" });
    }
    res.json(updatedMaster);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server xatosi" });
  }
};

// ✅ O‘chirish
exports.deleteMaster = async (req, res) => {
  try {
    const deletedMaster = await Master.delete(req.params.id);
    if (!deletedMaster) {
      return res.status(404).json({ message: "Master topilmadi" });
    }
    res.json({ message: "Master o‘chirildi" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server xatosi" });
  }
};