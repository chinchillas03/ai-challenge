import app from './app.js';
import 'dotenv/config';
import { initDB } from './services/mysql.service.js';

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await initDB();

    app.listen(PORT, () => {
      console.log(`Backend escuchando en puerto ${PORT}`);
    });
  } catch (err) {
    console.error('Error iniciando servidor:', err);
    process.exit(1);
  }
})();
