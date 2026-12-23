import express from 'express';
import ticketRoutes from './routes/ticketRoutes.js';

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  const now = new Date().toISOString();
  console.log(`[${now}] ${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  return res.json({ name: 'HelpDesk API', version: '1.0' });
});

app.use('/api/tickets', ticketRoutes);

app.use((req, res) => {
  return res.status(404).json({ message: 'Route introuvable' });
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'JSON invalide' });
  }
  console.error(err);
  return res.status(500).json({ message: 'Erreur serveur' });
});

export default app;