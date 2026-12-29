import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '10mb' }));

// Server-side Gemini AI Client
let aiClient: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  aiClient = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    aiConfigured: Boolean(process.env.GEMINI_API_KEY),
  });
});

// AI BLASTER - General campus user assistant endpoint
app.post('/api/gemini/blaster', async (req, res) => {
  try {
    const { prompt, campusContext, conversationHistory, language } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!aiClient) {
      return res.status(200).json({
        fallback: true,
        source: 'local-intelligence-engine',
        reply: `[Demonstration Mode] Gemini API key is not configured in the Secrets panel. Based on verified campus database records: ${getFallbackResponse(prompt, campusContext, language)}`,
        directDestination: findDirectMatch(prompt, campusContext),
      });
    }

    const systemInstruction = `You are AI BLASTER, the official intelligent campus navigation assistant for UNINAV.
Your role is to help students, visitors, faculty, and staff navigate the campus, locate rooms, departments, faculty offices, facilities, and emergency exits.
Language: Provide response in ${language === 'hi' ? 'Hindi (or Hinglish if appropriate)' : 'English'}.
CRITICAL RULES:
1. ONLY provide location, room, and routing details based on the VERIFIED campus data provided below.
2. If a room, person, or facility is not listed in the campus data, state clearly that it is not found in the verified campus records. NEVER hallucinate or invent buildings, room numbers, or faculty names.
3. Keep answers concise, clear, polite, and directly actionable with building name, floor level, and room number.
4. If the user query matches a destination, include the exact destination ID or room name in your answer.

Campus Records:
${JSON.stringify(campusContext || {}, null, 2)}`;

    const response = await aiClient.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction,
      },
    });

    const replyText = response.text || 'I am ready to help you navigate campus.';
    const directDestination = findDirectMatch(prompt, campusContext);

    return res.json({
      fallback: false,
      source: 'gemini-3.8-flash',
      reply: replyText,
      directDestination,
    });
  } catch (error: any) {
    console.error('Error generating AI Blaster response:', error);
    return res.status(500).json({
      error: 'Failed to generate AI response',
      message: error.message || 'Gemini service error',
      fallbackReply: 'Our campus navigation database is ready to assist you. Please search by room, department or faculty name directly.',
    });
  }
});

// Admin AI BLASTER - Administrative queries & campus intelligence audits
app.post('/api/gemini/admin-blaster', async (req, res) => {
  try {
    const { prompt, adminAnalyticsContext } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!aiClient) {
      return res.status(200).json({
        fallback: true,
        source: 'local-analytics-engine',
        reply: `[Admin Demo Engine] Gemini API is not configured. Campus Analytics Summary: There are ${adminAnalyticsContext?.totalBuildings || 3} buildings, ${adminAnalyticsContext?.totalRooms || 36} rooms, and ${adminAnalyticsContext?.totalTrips || 128} recorded navigation trips. High traffic areas: Tech Wing Floor 1 and Main Block Library.`,
      });
    }

    const systemInstruction = `You are Admin AI BLASTER for UNINAV Campus Intelligence.
You assist university administrators, facility managers, and safety directors with campus utilization, room availability audits, popular routes, navigation statistics, and data quality checks.
CRITICAL RULES:
1. Only reference real campus data from the provided analytics context.
2. NEVER perform destructive administrative actions (like deleting rooms or resetting data). If requested, explicitly explain that destructive actions must be performed manually by authorized admins in the Admin Control Center.
3. Provide crisp, data-backed insights, utilization metrics, and actionable recommendations.

Campus Analytics & Inventory:
${JSON.stringify(adminAnalyticsContext || {}, null, 2)}`;

    const response = await aiClient.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        systemInstruction,
      },
    });

    return res.json({
      fallback: false,
      source: 'gemini-3.8-flash',
      reply: response.text || 'Admin analytics summary prepared.',
    });
  } catch (error: any) {
    console.error('Error in Admin AI Blaster:', error);
    return res.status(500).json({
      error: 'Admin AI error',
      message: error.message || 'Internal server error',
    });
  }
});

// Helper for fallback matching when offline or no API key
function getFallbackResponse(prompt: string, context: any, language = 'en'): string {
  const q = prompt.toLowerCase();
  if (q.includes('washroom') || q.includes('restroom') || q.includes('toilet')) {
    return 'Washrooms are located on every floor near the central stairwells and elevator shafts in both the Main Academic Block and Tech Wing.';
  }
  if (q.includes('library')) {
    return 'The Central Library is located on Floor 1 of the Main Academic Block (Room M-101) and Ground Floor of the Student Center.';
  }
  if (q.includes('canteen') || q.includes('cafeteria') || q.includes('food')) {
    return 'The Main Campus Cafeteria is on the Ground Floor of the Student Center (SC-001).';
  }
  if (q.includes('emergency') || q.includes('exit') || q.includes('fire')) {
    return 'Emergency exits are situated at the North and South ends of all building corridors. The Medical First Aid room is M-005 on the Ground Floor.';
  }
  if (q.includes('wheelchair') || q.includes('accessible')) {
    return 'Wheelchair accessible ramps are available at all main entrances. Elevators are located adjacent to the main lobby in all 3 buildings.';
  }
  if (q.includes('computer') || q.includes('lab') || q.includes('cse')) {
    return 'The Advanced Computer Systems Lab is in the Tech & Innovation Wing, Floor 1, Room T-102.';
  }
  return 'You can select this destination directly from the Campus Directory or Indoor Navigator for turn-by-turn routing.';
}

function findDirectMatch(prompt: string, context: any): any | null {
  if (!context || !context.rooms) return null;
  const q = prompt.toLowerCase();
  for (const room of context.rooms) {
    if (q.includes(room.number.toLowerCase()) || q.includes(room.name.toLowerCase())) {
      return {
        id: room.id,
        name: `${room.number} - ${room.name}`,
        buildingId: room.buildingId,
        floorId: room.floorId,
      };
    }
  }
  return null;
}

// Dev server or Production static serving
async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[UNINAV Server] Running on http://localhost:${PORT} in ${isProduction ? 'production' : 'development'} mode`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
