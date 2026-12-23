import app from './app.js';
import { connectDB } from './config/database.js';

const PORT = 3100;

async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`HelpDesk API : http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Connexion MongoDB impossible');
    process.exit(1);
  }
}

start();