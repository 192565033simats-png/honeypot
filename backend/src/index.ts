import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

const app = express();
const port = Number(process.env.PORT || 5345);

app.use(cors());
app.use(express.json());
app.use(morgan('tiny'));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'honeypot-memory-allocator-backend' });
});

app.post('/api/feedback', (req, res) => {
  const { message } = req.body;
  res.json({ status: 'received', message: message || 'empty' });
});

app.get('/api/overview', (_req, res) => {
  res.json({
    uptime: process.uptime(),
    version: '1.0.0',
    supportedAlgorithms: ['FirstFit', 'BestFit', 'WorstFit', 'BOMDSAF-DS'],
  });
});

app.listen(port, () => {
  console.log(`Honeypot Memory Allocator backend running on http://localhost:${port}`);
});
