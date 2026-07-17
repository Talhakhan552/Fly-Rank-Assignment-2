class TodoService {
  constructor(repo) {
    this.repo = repo;
  }

  async create(data) {
    return await this.repo.create(data);
  }

  async getById(id) {
    return await this.repo.getById(id);
  }

  async list() {
    return await this.repo.list();
  }

  async update(id, data) {
    return await this.repo.update(id, data);
  }

  async delete(id) {
    return await this.repo.delete(id);
  }
}

module.exports = TodoService;