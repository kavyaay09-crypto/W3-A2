const pool = require('../db/pool');

class PostgresItemRepository {
  async create({ name, description }) {
    const result = await pool.query(
      'INSERT INTO items (name, description) VALUES ($1, $2) RETURNING *',
      [name, description ?? null]
    );
    return result.rows[0];
  }

  async findAll() {
    const result = await pool.query('SELECT * FROM items ORDER BY id');
    return result.rows;
  }

  async findById(id) {
    const result = await pool.query('SELECT * FROM items WHERE id = $1', [id]);
    return result.rows[0] ?? null;
  }

  async update(id, patch) {
    const existing = await this.findById(id);
    if (!existing) return null;
    const name = patch.name ?? existing.name;
    const description = patch.description ?? existing.description;
    const result = await pool.query(
      'UPDATE items SET name = $1, description = $2 WHERE id = $3 RETURNING *',
      [name, description, id]
    );
    return result.rows[0];
  }

  async delete(id) {
    const result = await pool.query('DELETE FROM items WHERE id = $1', [id]);
    return result.rowCount > 0;
  }
}

module.exports = PostgresItemRepository;
