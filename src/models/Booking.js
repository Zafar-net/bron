const pool = require("../config/db");

class Booking {
  // ✅ Yangi booking yaratish
  static async create(user_id, master_id, service_id, date, time, status = "pending") {
    const result = await pool.query(
      `INSERT INTO bookings (user_id, master_id, service_id, date, time, status, created_at) 
       VALUES ($1, $2, $3, $4, $5, $6, NOW()) 
       RETURNING *`,
      [user_id, master_id, service_id, date, time, status]
    );
    return result.rows[0];
  }

  // ✅ Barcha bookinglarni olish (Admin)
  static async getAll() {
    const result = await pool.query(
      `SELECT b.*, 
              u.name AS client_name, 
              mu.name AS master_name,
              s.name AS service_name
       FROM bookings b
       JOIN users u ON b.user_id = u.id
       JOIN masters m ON b.master_id = m.id
       JOIN users mu ON m.user_id = mu.id
       JOIN services s ON b.service_id = s.id
       ORDER BY b.date ASC, b.time ASC`
    );
    return result.rows;
  }

  // ✅ Usta bo‘yicha bookinglarni olish
  static async getByMaster(master_id) {
    const result = await pool.query(
      `SELECT b.*, 
              s.name AS service_name, 
              u.name AS client_name
       FROM bookings b
       JOIN services s ON b.service_id = s.id
       JOIN users u ON b.user_id = u.id
       WHERE b.master_id = $1
       ORDER BY b.date ASC, b.time ASC`,
      [master_id]
    );
    return result.rows;
  }

  // ✅ Foydalanuvchi bo‘yicha bookinglarni olish
  static async getByUser(user_id) {
    const result = await pool.query(
      `SELECT b.*, 
              s.name AS service_name, 
              mu.name AS master_name
       FROM bookings b
       JOIN services s ON b.service_id = s.id
       JOIN masters m ON b.master_id = m.id
       JOIN users mu ON m.user_id = mu.id
       WHERE b.user_id = $1
       ORDER BY b.date ASC, b.time ASC`,
      [user_id]
    );
    return result.rows;
  }

  // ✅ Booking statusini yangilash
  static async updateStatus(id, status) {
    const result = await pool.query(
      `UPDATE bookings SET status = $1 WHERE id = $2 RETURNING *`,
      [status, id]
    );
    return result.rows[0];
  }

  // ✅ Bookingni o‘chirish
  static async delete(id) {
    const result = await pool.query(
      `DELETE FROM bookings WHERE id = $1 RETURNING *`, 
      [id]
    );
    return result.rows[0];
  }

  // ✅ Bitta bookingni olish
  static async getById(id) {
    const result = await pool.query(
      `SELECT * FROM bookings WHERE id = $1`, 
      [id]
    );
    return result.rows[0];
  }
}

module.exports = Booking;