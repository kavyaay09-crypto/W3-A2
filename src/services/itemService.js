class ItemService {
  constructor(repository) {
    this.repository = repository;
  }

  createItem(data) {
    if (!data || !data.name) {
      throw new Error('name is required');
    }
    return this.repository.create(data);
  }

  listItems() {
    return this.repository.findAll();
  }

  getItem(id) {
    return this.repository.findById(id);
  }

  updateItem(id, patch) {
    return this.repository.update(id, patch);
  }

  deleteItem(id) {
    return this.repository.delete(id);
  }
}

module.exports = ItemService;
