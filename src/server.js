require("dotenv").config();
const app = require("./app");
const pool = require("./config/db");
const PORT = process.env.PORT || 4000;
const masterRoutes = require("./routes/masterRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const TelegramBot = require("node-telegram-bot-api");

// Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/masters", masterRoutes);
app.use("/api/services", serviceRoutes);

// ✅ Telegram bot ishga tushirish
const bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: true });

// /start komandasi
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, "Salom! 📱 Telefon raqamingizni yuboring:", {
    reply_markup: {
      keyboard: [[{ text: "📲 Telefon raqamni yuborish", request_contact: true }]],
      resize_keyboard: true,
      one_time_keyboard: true,
    },
  });
});

// Telefon raqam kelganda
bot.on("contact", async (msg) => {
  const chatId = msg.chat.id;
  const phone = msg.contact.phone_number;

  try {
    const formattedPhone = phone.startsWith("+") ? phone : `+${phone}`;
    const result = await pool.query(
      "UPDATE users SET telegram_id = $1 WHERE phone = $2 RETURNING *",
      [chatId, formattedPhone]
    );

    if (result.rowCount > 0) {
      bot.sendMessage(chatId, `✅ Chat ID saqlandi! Endi OTP olish mumkin.`);
    } else {
      bot.sendMessage(chatId, `⚠️ Bu telefon raqami topilmadi: ${formattedPhone}`);
    }
  } catch (err) {
    console.error("DB Error:", err);
    bot.sendMessage(chatId, "❌ Xatolik yuz berdi.");
  }
});

console.log("📢 Telegram bot ishga tushdi...");

// Server
app.listen(PORT, () => {
  console.log(`🚀 Server ${PORT} portda ishga tushdi`);
});