import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import analysisRoutes from './routes/analysis.routes.js';


dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: '🏆 TouristMode API Running' });
});

app.use('/api/analyze', analysisRoutes);

export default app;
