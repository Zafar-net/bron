const pool = require("../config/db");

class OtpCode {
  static async create(userId, code, expiresAt) {
    const result = await pool.query(
      `INSERT INTO otp_codes (user_id, code, expires_at)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [userId, code, expiresAt]
    );
    return result.rows[0];
  }

  static async findValidCode(userId, code) {
    const result = await pool.query(
      `SELECT * FROM otp_codes 
       WHERE user_id = $1 
         AND code = $2 
         AND expires_at > NOW()
       ORDER BY expires_at DESC
       LIMIT 1`,
      [userId, code]
    );
    return result.rows[0];
  }

  static async deleteByUserId(userId) {
    await pool.query(`DELETE FROM otp_codes WHERE user_id = $1`, [userId]);
  }
}

module.exports = OtpCode;