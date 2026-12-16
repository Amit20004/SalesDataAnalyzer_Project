import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const { Pool } = pg;

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 5432,
});

console.log("Checking ENV:", process.env.DB_USER, process.env.DB_PASSWORD);

pool.connect((err, client, release) => {
    if (err) {
        console.log("Error while connecting database in node.js", err);
    } else {
        console.log("Database connected successfully in node.js");
        release();
    }
});

export default pool;