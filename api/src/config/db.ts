import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test rapide de connexion au démarrage
db.getConnection()
  .then((conn) => {
    console.log('✅ Connecté à MySQL avec succès !');
    conn.release();
  })
  .catch((err) => {
    console.error('❌ Erreur de connexion MySQL :', err.message);
  });

export default db;