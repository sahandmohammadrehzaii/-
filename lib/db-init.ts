import mysql from "mysql2/promise";

let initialized = false;

const DB_HOST = process.env.DB_HOST || "127.0.0.1";
const DB_PORT = Number(process.env.DB_PORT || 3306);
const DB_USER = process.env.DB_USER || "root";
const DB_PASSWORD = process.env.DB_PASSWORD || "";
const DB_NAME = process.env.DB_NAME || "learning_app";

export const dbPool = mysql.createPool({
  host: DB_HOST,
  port: DB_PORT,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function initializeDatabase() {
  if (initialized) return;

  const connection = await mysql.createConnection({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD,
  });

  try {
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
    await connection.query(`USE \`${DB_NAME}\``);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        age INT NULL,
        birth_date DATE NULL,
        phone VARCHAR(20) NULL,
        national_code VARCHAR(20) NULL,
        profile_image_url TEXT NULL,
        is_blocked TINYINT(1) NOT NULL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    const alterUserQueries = [
      `ALTER TABLE users ADD COLUMN password_hash VARCHAR(255) NULL`,
      `ALTER TABLE users ADD COLUMN age INT NULL`,
      `ALTER TABLE users ADD COLUMN birth_date DATE NULL`,
      `ALTER TABLE users ADD COLUMN phone VARCHAR(20) NULL`,
      `ALTER TABLE users ADD COLUMN national_code VARCHAR(20) NULL`,
      `ALTER TABLE users ADD COLUMN profile_image_url TEXT NULL`,
      `ALTER TABLE users ADD COLUMN is_blocked TINYINT(1) NOT NULL DEFAULT 0`,
      `ALTER TABLE users ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`,
      `ALTER TABLE users MODIFY COLUMN password VARCHAR(255) NULL`,
    ];

    for (const query of alterUserQueries) {
      try {
        await connection.query(query);
      } catch {
        // column already exists
      }
    }

    try {
      await connection.query(`
        UPDATE users
        SET password_hash = password
        WHERE (password_hash IS NULL OR password_hash = '')
          AND password IS NOT NULL
      `);
    } catch {
      // legacy password column does not exist
    }

    await connection.query(`
      CREATE TABLE IF NOT EXISTS user_roles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        role VARCHAR(50) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

        UNIQUE KEY unique_user_role (user_id, role),
        INDEX idx_user_roles_user_id (user_id),
        INDEX idx_user_roles_role (role),

        CONSTRAINT fk_user_roles_user
          FOREIGN KEY (user_id)
          REFERENCES users(id)
          ON DELETE CASCADE
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS tickets (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NULL,
        title VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        priority ENUM('low', 'medium', 'high') NOT NULL DEFAULT 'medium',
        status ENUM('open', 'in_progress', 'closed') NOT NULL DEFAULT 'open',
        image_url TEXT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

        INDEX idx_tickets_user_id (user_id),
        INDEX idx_tickets_priority (priority),
        INDEX idx_tickets_status (status)
      )
    `);

    initialized = true;
  } finally {
    await connection.end();
  }
}
