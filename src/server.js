import app from './app.js';
import { connectDB } from './config/database.js';

const PORT = process.env.PORT ?? 3100;

async function start() {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET manquant');
  await connectDB();
  app.listen(PORT, () => console.log(`HelpDesk API : http://localhost:${PORT}`));
}

start().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
