require('dotenv').config();
const express = require('express');

const ItemService = require('./services/itemService');
const buildItemRoutes = require('./routes/items');
const InMemoryItemRepository = require('./repositories/inMemoryItemRepository');
const PostgresItemRepository = require('./repositories/postgresItemRepository');

// This is the one line that changes to swap storage backends.
// Everything downstream (ItemService, the routes) only ever sees
// the repository interface, never this decision.
const repository =
  process.env.REPOSITORY === 'postgres'
    ? new PostgresItemRepository()
    : new InMemoryItemRepository();

const itemService = new ItemService(repository);

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', repository: process.env.REPOSITORY || 'memory' });
});

app.use('/items', buildItemRoutes(itemService));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(
    `A2 service listening on port ${port} (repository: ${process.env.REPOSITORY || 'memory'})`
  );
});
