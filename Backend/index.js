const app = require('./app');
const { PORT } = require('./config');
const { pool } = require('./database');

async function main() {
  try {
    await pool.query('SELECT NOW()');
    console.log('Conexión exitosa a la base de datos.');

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto ${PORT}`);
    });
  } catch (error) {
    console.error('Error al conectar a la base de datos:', error);
  }
}

main();