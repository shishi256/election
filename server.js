import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Serve static files from the React app build directory
// In a real production environment, you would run `npm run build` first
app.use(express.static(path.join(__dirname, 'dist')));

// Simple API endpoint for AI chat (placeholder for real integration)
app.post('/api/chat', (req, res) => {
  const { message, eli10 } = req.body;
  
  // This could call Groq, OpenAI, Gemini, etc.
  // For now, it's a placeholder. The frontend currently uses client-side logic.
  res.json({ 
    status: 'success',
    message: 'Backend is ready for AI integration!',
    received: message
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// The "catchall" handler: for any request that doesn't
// match one above, send back React's index.html file.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});
