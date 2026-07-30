class InMemoryItemRepository {
  constructor() {
    this.items = new Map();
    this.nextId = 1;
  }

  async create({ name, description }) {
    const id = this.nextId++;
    const item = {
      id,
      name,
      description: description ?? null,
      created_at: new Date().toISOString(),
    };
    this.items.set(id, item);
    return item;
  }

  async findAll() {
    return Array.from(this.items.values());
  }

  async findById(id) {
    return this.items.get(Number(id)) ?? null;
  }

  async update(id, patch) {
    const existing = this.items.get(Number(id));
    if (!existing) return null;
    const updated = { ...existing, ...patch };
    this.items.set(Number(id), updated);
    return updated;
  }

  async delete(id) {
    return this.items.delete(Number(id));
  }
}

module.exports = InMemoryItemRepository;
