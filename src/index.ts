import cors from 'cors';
import express from 'express';
import notesRouter from './routes/notes.js';
import authRouter from './routes/auth.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/ping', (_, res) => {
  res.send('Hello, World!');
});

//-> CORS configuration

app.use(cors({
  origin: [
    'http://localhost:3000', // Frontend Dev
    'https://miapp.com' // Prod
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true // if you need cookies
}));

//-> Middlewares

// JSON validation

app.use(express.json({ 
  limit: '10mb' // Limit payload size
}));

// Basic logging

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Error handling

app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err.message);
  
  res.status(err.status || 500).json({
    error: 'Algo salió mal',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Error interno del servidor'
  });
});

// Routes configuration

app.use('/api/notes', notesRouter);
app.use('/api/auth', authRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});