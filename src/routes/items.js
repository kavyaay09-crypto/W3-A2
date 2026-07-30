const express = require('express');

function buildItemRoutes(itemService) {
  const router = express.Router();

  router.post('/', async (req, res) => {
    try {
      const item = await itemService.createItem(req.body);
      res.status(201).json(item);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  router.get('/', async (req, res) => {
    res.json(await itemService.listItems());
  });

  router.get('/:id', async (req, res) => {
    const item = await itemService.getItem(req.params.id);
    if (!item) return res.status(404).json({ error: 'not found' });
    res.json(item);
  });

  router.patch('/:id', async (req, res) => {
    const item = await itemService.updateItem(req.params.id, req.body);
    if (!item) return res.status(404).json({ error: 'not found' });
    res.json(item);
  });

  router.delete('/:id', async (req, res) => {
    const ok = await itemService.deleteItem(req.params.id);
    if (!ok) return res.status(404).json({ error: 'not found' });
    res.status(204).end();
  });

  return router;
}

module.exports = buildItemRoutes;
