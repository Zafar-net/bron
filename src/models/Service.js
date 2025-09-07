const pool = require("../config/db");

class Service {
  // ✅ Xizmat yaratish
  static async create({ name, price, duration }) {
    const query = `
      INSERT INTO services (name, price, duration, created_at)
      VALUES ($1, $2, $3, NOW())
      RETURNING *`;
    const values = [name, price, duration];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  // ✅ Barcha xizmatlarni olish
  static async getAll() {
    const query = `SELECT * FROM services ORDER BY id DESC`;
    const result = await pool.query(query);
    return result.rows;
  }

  // ✅ ID bo‘yicha xizmat olish
  static async getById(id) {
    const query = `SELECT * FROM services WHERE id = $1`;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  // ✅ Xizmatni yangilash (qisman)
  static async update(id, { name, price, duration }) {
    const query = `
      UPDATE services
      SET 
        name = COALESCE($1, name),
        price = COALESCE($2, price),
        duration = COALESCE($3, duration),
        updated_at = NOW()
      WHERE id = $4
      RETURNING *`;
    const values = [name, price, duration, id];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  // ✅ Xizmatni o‘chirish
  static async delete(id) {
    const query = `DELETE FROM services WHERE id = $1 RETURNING *`;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
}

module.exports = Service;