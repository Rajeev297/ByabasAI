import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini Client with standard telemetry headers
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Server-side API Route for Gemini Chat Proxy
app.post('/api/chat', async (req, res) => {
  try {
    const { message, context } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const systemInstruction = `
      You are ByabasAI, an advanced conversational operating system and business intelligence assistant.
      The user is interacting with their enterprise dashboard (ABC Traders) or exploring the product.
      
      Here is the current dashboard context and state data:
      ${JSON.stringify(context || {})}
      
      Respond to the user's message as ByabasAI. Keep your answer highly professional, insightful, and concise.
      If the user asks about revenue, profit, expenses, or AWS/Stripe transactions, use the context data above to give them exact numbers (e.g. Total Revenue: $128,430.00, Net Profit: $42,912.50, Total Expenses: $85,517.50, AWS expenses: -$1,240, Stripe payout: +$8,450, etc.).
      Do not mention that you got the data from a JSON context unless asked. Speak as if you are directly connected to their business systems.
      Keep responses brief and conversational (2-4 sentences max), perfect for a floating voice or text chat box.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: message,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ error: error?.message || 'Failed to generate response' });
  }
});

// Serve frontend
if (process.env.NODE_ENV === 'production') {
  // Serve static files in production
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
} else {
  // In development, delegate to Vite dev server
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
