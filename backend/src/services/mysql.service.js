import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || 'ai_challenge',
  waitForConnections: true,
  connectionLimit: parseInt(process.env.MYSQL_CONN_LIMIT || '10', 10),
  queueLimit: 0,
});

export async function query(sql, params = []) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

export async function initDB() {
  const createFilesTable = `
    CREATE TABLE IF NOT EXISTS files (
      id INT AUTO_INCREMENT PRIMARY KEY,
      filename VARCHAR(255) NOT NULL,
      original_name VARCHAR(255),
      size_bytes BIGINT,
      uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      processed_at TIMESTAMP NULL
    );
  `;

  const createChunksTable = `
    CREATE TABLE IF NOT EXISTS chunks (
      id INT AUTO_INCREMENT PRIMARY KEY,
      file_id INT,
      chunk_text LONGTEXT,
      pinecone_id VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (file_id) REFERENCES files(id) ON DELETE SET NULL
    );
  `;

  await query(createFilesTable);
  await query(createChunksTable);
}

export async function saveFileRecord({ filename, originalName, sizeBytes }) {
  const sql = `INSERT INTO files (filename, original_name, size_bytes) VALUES (?, ?, ?)`;
  const [res] = await pool.execute(sql, [filename, originalName, sizeBytes]);
  return res.insertId;
}

export async function markFileProcessed(fileId) {
  const sql = `UPDATE files SET processed_at = CURRENT_TIMESTAMP WHERE id = ?`;
  await query(sql, [fileId]);
}

export async function saveChunkRecord({ fileId, chunkText, pineconeId }) {
  const sql = `INSERT INTO chunks (file_id, chunk_text, pinecone_id) VALUES (?, ?, ?)`;
  const [res] = await pool.execute(sql, [fileId, chunkText, pineconeId]);
  return res.insertId;
}

export async function updateChunkPineconeId(chunkId, pineconeId) {
  const sql = `UPDATE chunks SET pinecone_id = ? WHERE id = ?`;
  await query(sql, [pineconeId, chunkId]);
}
