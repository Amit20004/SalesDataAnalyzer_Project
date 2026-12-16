import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './db.js'
import router from './router.js'

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const PORT = process.env.SERVER_PORT || 5000;

app.get('/', (req, res) => {
    res.send('this is testing route');
});



app.use('/api', router)

app.listen(PORT, () => {
    console.log(`Server is running on port number ${PORT}`);
});