// models/Review.js
const pool = require("../config/db");

class Review {
  // ✅ Yangi sharh yaratish
  static async create(booking_id, rating, comment) {
    const result = await pool.query(
      `INSERT INTO reviews (booking_id, rating, comment, created_at, updated_at) 
       VALUES ($1, $2, $3, NOW(), NOW()) 
       RETURNING id, booking_id, rating, comment, created_at, updated_at`,
      [booking_id, rating, comment]
    );
    return result.rows[0];
  }

  // ✅ Bitta booking bo‘yicha sharh
  static async getByBooking(booking_id) {
    const result = await pool.query(
      `SELECT id, booking_id, rating, comment, created_at, updated_at
       FROM reviews 
       WHERE booking_id = $1`,
      [booking_id]
    );
    return result.rows[0];
  }

  // ✅ Master bo‘yicha barcha sharhlar
  static async getByMaster(master_id) {
    const result = await pool.query(
      `SELECT r.id, r.booking_id, r.rating, r.comment, r.created_at, r.updated_at,
              u.name AS client_name, b.date, b.time
       FROM reviews r
       JOIN bookings b ON r.booking_id = b.id
       JOIN users u ON b.user_id = u.id
       WHERE b.master_id = $1
       ORDER BY r.created_at DESC`,
      [master_id]
    );
    return result.rows;
  }

  // ✅ Admin → barcha sharhlar
  static async getAll() {
    const result = await pool.query(
      `SELECT r.id, r.booking_id, r.rating, r.comment, r.created_at, r.updated_at,
              u.name AS client_name, m.name AS master_name, b.date, b.time
       FROM reviews r
       JOIN bookings b ON r.booking_id = b.id
       JOIN users u ON b.user_id = u.id
       JOIN masters m ON b.master_id = m.id
       ORDER BY r.created_at DESC`
    );
    return result.rows;
  }

  // ✅ User → o‘z sharhlari
  static async getByUser(user_id) {
    const result = await pool.query(
      `SELECT r.id, r.booking_id, r.rating, r.comment, r.created_at, r.updated_at,
              m.name AS master_name, b.date, b.time
       FROM reviews r
       JOIN bookings b ON r.booking_id = b.id
       JOIN masters m ON b.master_id = m.id
       WHERE b.user_id = $1
       ORDER BY r.created_at DESC`,
      [user_id]
    );
    return result.rows;
  }

  // ✅ Sharhni yangilash
  static async update(id, rating, comment) {
    const result = await pool.query(
      `UPDATE reviews
       SET rating = $1, comment = $2, updated_at = NOW()
       WHERE id = $3
       RETURNING id, booking_id, rating, comment, created_at, updated_at`,
      [rating, comment, id]
    );
    return result.rows[0];
  }

  // ✅ Sharhni o‘chirish
  static async delete(id) {
    const result = await pool.query(
      `DELETE FROM reviews 
       WHERE id = $1 
       RETURNING id, booking_id, rating, comment, created_at, updated_at`,
      [id]
    );
    return result.rows[0];
  }

  // ✅ ID bo‘yicha sharh (controller uchun kerak bo‘lishi mumkin)
  static async getById(id) {
    const result = await pool.query(
      `SELECT * FROM reviews WHERE id = $1`,
      [id]
    );
    return result.rows[0];
  }
}

module.exports = Review;