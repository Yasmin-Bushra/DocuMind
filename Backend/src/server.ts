
import express from 'express';
import cors from 'cors';
import 'dotenv/config';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'DocuMind API is running!',
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`DocuMind API running on http://localhost:${PORT}`);
});
