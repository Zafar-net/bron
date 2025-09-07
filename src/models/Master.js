const pool = require("../config/db");

class Master {
  // ✅ Master yaratish
  static async create({ user_id, gender, speciallity }) {
    const query = `
      INSERT INTO masters (user_id, gender, speciallity, created_at)
      VALUES ($1, $2, $3, NOW())
      RETURNING *`;
    const values = [user_id, gender, speciallity];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  // ✅ Barcha masterlarni olish (user ma'lumoti bilan)
  static async getAll() {
    const query = `
      SELECT m.*, u.name, u.phone
      FROM masters m
      JOIN users u ON m.user_id = u.id
      ORDER BY m.id DESC`;
    const result = await pool.query(query);
    return result.rows;
  }

  // ✅ ID bo‘yicha master olish
  static async getById(id) {
    const query = `
      SELECT m.*, u.name, u.phone
      FROM masters m
      JOIN users u ON m.user_id = u.id
      WHERE m.id = $1`;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  // ✅ Master yangilash (qisman yangilash)
  static async update(id, { gender, speciallity }) {
    const query = `
      UPDATE masters
      SET gender = COALESCE($1, gender),
          speciallity = COALESCE($2, speciallity),
          updateed_at = NOW()
      WHERE id = $3
      RETURNING *`;
    const values = [gender, speciallity, id];
    const result = await pool.query(query, values);
    return result.rows[0];
  }

  // ✅ Master o‘chirish
  static async delete(id) {
    const query = `
      DELETE FROM masters
      WHERE id = $1
      RETURNING *`;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }
}

module.exports = Master;