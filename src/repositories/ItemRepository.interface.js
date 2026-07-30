/**
 * This file isn't imported anywhere — it's the contract, written down.
 * Both InMemoryItemRepository and PostgresItemRepository implement every
 * method here with the same signature and return shape. ItemService only
 * ever talks to this shape, never to a concrete class, which is what makes
 * swapping the storage backend a one-file change.
 *
 * create({ name, description })   -> Promise<Item>
 * findAll()                       -> Promise<Item[]>
 * findById(id)                    -> Promise<Item|null>
 * update(id, { name?, description? }) -> Promise<Item|null>
 * delete(id)                      -> Promise<boolean>
 *
 * Item shape: { id, name, description, created_at }
 */
