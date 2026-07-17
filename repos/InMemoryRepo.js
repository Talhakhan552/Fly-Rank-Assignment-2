class InMemoryRepo {
  constructor() {
    this.data = [];
    this.nextId = 1;
  }

  create(data) {
    const item = { id: this.nextId++, ...data };
    this.data.push(item);
    return item;
  }

  getById(id) {
    return this.data.find(item => item.id === id) || null;
  }

  list() {
    return this.data;
  }

  update(id, data) {
    const item = this.getById(id);
    if (!item) return null;
    Object.assign(item, data);
    return item;
  }

  delete(id) {
    this.data = this.data.filter(item => item.id !== id);
    return true;
  }
}

module.exports = InMemoryRepo;