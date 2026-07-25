import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load single root .env file
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Initialize MongoDB connection
connectDB();

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'ContactManager MERN API Server',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: "Backend is updated"
  });
});
app.use('/api/contacts', contactRoutes);
app.use('/api/categories', categoryRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('<h1>ContactHub MERN Backend Server Active</h1><p>API endpoints running at /api/health</p>');
});

app.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`🚀 ContactHub MERN Server running on port ${PORT}`);
  console.log(`🔗 REST API Health Check: http://localhost:${PORT}/api/health`);
  console.log(`=================================================`);
});
