import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import uploadRoutes from './routes/upload.routes.js';
import chatRoutes from './routes/chat.routes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/upload', uploadRoutes);
app.use('/api/chat', chatRoutes);

export default app;