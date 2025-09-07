const bcrypt = require("bcrypt");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const pool = require("../config/db");
const TelegramBot = require("node-telegram-bot-api");

const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: false });

/**
 * Register User
 */
exports.register = async (req, res) => {
  try {
    const { name, phone, password } = req.body;

    if (!name || !phone || !password) {
      return res.status(400).json({ message: "Barcha maydonlarni to‘ldiring" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Parol kamida 6 belgidan iborat bo‘lishi kerak" });
    }

    const existingUser = await User.findByPhone(phone);
    if (existingUser) {
      return res.status(400).json({ message: "Foydalanuvchi mavjud" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create(name, phone, hashedPassword);

    return res.status(201).json({
      message: "Ro‘yxatdan o‘tildi",
      token: generateToken(newUser),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

/**
 * Login User
 */
exports.login = async (req, res) => {
  try {
    const { phone, password } = req.body;

    if (!phone || !password) {
      return res.status(400).json({ message: "Telefon raqam va parol kiriting" });
    }

    const user = await User.findByPhone(phone);
    if (!user) {
      return res.status(400).json({ message: "Foydalanuvchi topilmadi" });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ message: "Parol noto‘g‘ri" });
    }

    return res.json({
      message: "Kirish muvaffaqiyatli",
      token: generateToken(user),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

/**
 * Send OTP via Telegram
 */
exports.sendOtp = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({ message: "Telefon raqam kiriting" });
    }

    const user = await User.findByPhone(phone);
    if (!user) {
      return res.status(400).json({ message: "Foydalanuvchi topilmadi" });
    }

    if (!user.telegram_id) {
      return res.status(400).json({ message: "Foydalanuvchining Telegram chat ID topilmadi" });
    }

    // Eski kodlarni o‘chirish
    await pool.query(`DELETE FROM otp_codes WHERE user_id = $1`, [user.id]);

    // 6 xonali OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    await pool.query(
      `INSERT INTO otp_codes (user_id, code, expires_at) VALUES ($1, $2, $3)`,
      [user.id, otpCode, expiresAt]
    );

    await bot.sendMessage(user.telegram_id, `🔑 Sizning OTP kodingiz: ${otpCode}`);

    return res.json({ message: "OTP kod yuborildi" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

/**
 * Verify OTP
 */
exports.verifyOtp = async (req, res) => {
  try {
    const { phone, code } = req.body;

    if (!phone || !code) {
      return res.status(400).json({ message: "Telefon raqam va OTP kod kiriting" });
    }

    const user = await User.findByPhone(phone);
    if (!user) {
      return res.status(400).json({ message: "Foydalanuvchi topilmadi" });
    }

    const result = await pool.query(
      `SELECT * FROM otp_codes
       WHERE user_id = $1 AND code = $2 AND expires_at > NOW()
       ORDER BY id DESC LIMIT 1`,
      [user.id, code]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ message: "OTP noto‘g‘ri yoki muddati o‘tgan" });
    }

    await pool.query(`DELETE FROM otp_codes WHERE id = $1`, [result.rows[0].id]);

    return res.json({
      message: "OTP muvaffaqiyatli tasdiqlandi",
      token: generateToken(user),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};