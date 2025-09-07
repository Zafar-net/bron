const pool = require("../config/db");

class User {
  static async create(name, phone, passwordHash = null, role = "client", telegramId = null) {
    const result = await pool.query(
      `INSERT INTO users (name, phone, password_hash, role, telegram_id) 
       VALUES ($1, $2, $3, $4, $5) 
       RETURNING *`,
      [name, phone, passwordHash, role, telegramId]
    );
    return result.rows[0];
  }

  static async findByPhone(phone) {
    const result = await pool.query(
      "SELECT * FROM users WHERE phone = $1",
      [phone]
    );
    return result.rows[0];
  }

  static async findByPk(id) {
    const result = await pool.query(
      "SELECT * FROM users WHERE id = $1",
      [id]
    );
    return result.rows[0];
  }

  static async updateTelegramId(userId, telegramId) {
    const result = await pool.query(
      `UPDATE users SET telegram_id = $1 WHERE id = $2 RETURNING *`,
      [telegramId, userId]
    );
    return result.rows[0];
  }
}

module.exports = User;