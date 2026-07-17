const { Pool } = require('pg');

class PostgresRepo {
  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
  }

  async create(data) {
    const { title } = data;
    const result = await this.pool.query(
      'INSERT INTO todos (title) VALUES ($1) RETURNING *',
      [title]
    );
    return result.rows[0];
  }

  async getById(id) {
    const result = await this.pool.query(
      'SELECT * FROM todos WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  }

  async list() {
    const result = await this.pool.query('SELECT * FROM todos');
    return result.rows;
  }

  async update(id, data) {
    const { title, completed } = data;
    const result = await this.pool.query(
      'UPDATE todos SET title = COALESCE($1, title), completed = COALESCE($2, completed) WHERE id = $3 RETURNING *',
      [title, completed, id]
    );
    return result.rows[0] || null;
  }

  async delete(id) {
    await this.pool.query('DELETE FROM todos WHERE id = $1', [id]);
    return true;
  }
}

module.exports = PostgresRepo;