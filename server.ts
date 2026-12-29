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

app.use(express.json({ limit: '6mb' }));

// Shared server-side Gemini client (API key stays strictly on server)
const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY');
const ai = hasGeminiKey
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const VALID_CATEGORIES = new Set([
  'wet',
  'dry',
  'biomedical',
  'hazardous',
  'e_waste',
  'mixed_uncertain',
]);

function fallbackHelpAnswer(question: string, lang: 'en' | 'hi'): string {
  const q = question.toLowerCase();
  if (lang === 'hi' || /[\u0900-\u097F]/.test(question)) {
    if (q.includes('wet') || q.includes('गीला') || q.includes('banana') || q.includes('केला') || q.includes('food') || q.includes('खाना')) {
      return 'गीला कचरा (हरा डिब्बा): फल-सब्ज़ियों के छिलके, बचा हुआ खाना, चाय पत्ती और फूल हरे डिब्बे में डालें। इसे खाद (compost) बनाया जा सकता है।';
    }
    if (q.includes('dry') || q.includes('सूखा') || q.includes('plastic') || q.includes('प्लास्टिक') || q.includes('paper') || q.includes('कागज़')) {
      return 'सूखा कचरा (नीला डिब्बा): साफ और सूखे प्लास्टिक, बोतलें, कागज़, गत्ता, कांच और धातु नीले डिब्बे में डालें।';
    }
    if (q.includes('hazard') || q.includes('battery') || q.includes('बैटरी') || q.includes('medicine') || q.includes('दवाई') || q.includes('syringe')) {
      return 'खतरनाक / बायोमेडिकल कचरा (लाल डिब्बा): बैटरी, दवाइयां, टूटा कांच, सुई या रसायन लाल डिब्बे में अलग रखें। इन्हें सीधे हाथ से न छुएं।';
    }
    if (q.includes('report') || q.includes('शिकायत') || q.includes('qr')) {
      return 'शिकायत दर्ज करने के लिए "Report an issue" पर टैप करें, बिन का QR कोड स्कैन करें (या कोड टाइप करें), फ़ोटो लें और सबमिट करें। कर्मचारी की after-photo के बाद आपकी पुष्टि पर ही शिकायत बंद होती है।';
    }
    return 'मैं SWMS सहायक हूँ। आप मुझसे कचरा छंटाई (गीला, सूखा, खतरनाक, ई-कचरा), QR बिन शिकायत प्रक्रिया, पिकअप अनुरोध या अपनी रिपोर्ट की स्थिति के बारे में पूछ सकते हैं।';
  }

  if (q.includes('banana') || q.includes('food') || q.includes('wet') || q.includes('peel') || q.includes('tea') || q.includes('organic')) {
    return 'Wet Waste (Green Bin): Fruit & vegetable peels, cooked leftovers, tea leaves, eggshells, and garden flowers belong in the green bin for composting.';
  }
  if (q.includes('plastic') || q.includes('paper') || q.includes('bottle') || q.includes('dry') || q.includes('cardboard') || q.includes('metal')) {
    return 'Dry Waste (Blue Bin): Clean, dry plastics, PET bottles, paper, cardboard boxes, tin cans, and foil go into the blue recycling bin.';
  }
  if (q.includes('battery') || q.includes('medicine') || q.includes('syringe') || q.includes('needle') || q.includes('glass') || q.includes('hazard') || q.includes('chemical')) {
    return 'Hazardous / Biomedical Waste (Red Bin): Medicines, batteries, syringes, blades, broken glass, and chemical containers must be kept separate and never mixed with regular waste. Do not touch sharps directly.';
  }
  if (q.includes('phone') || q.includes('charger') || q.includes('e-waste') || q.includes('ewaste') || q.includes('bulb') || q.includes('laptop')) {
    return 'E-Waste: Old phones, chargers, cables, circuit boards, LED bulbs, and appliances must go to an authorised e-waste drop-off or scheduled e-waste pickup—never in household wet/dry bins.';
  }
  if (q.includes('qr') || q.includes('scan')) {
    return 'QR Dustbin Reporting: Tap "Scan bin QR" inside the Report form to pre-fill that exact bin and location automatically. If the camera fails or the label is damaged, type the short code printed under the QR.';
  }
  if (q.includes('report') || q.includes('close') || q.includes('confirm') || q.includes('how')) {
    return 'SWMS follows a closed loop: Report (mandatory photo) -> Admin assigns worker -> Worker uploads after-photo -> Resident confirms Resolved / Partly / Not resolved. A complaint is never marked Closed without proof and your confirmation.';
  }
  if (q.includes('pickup')) {
    return 'Doorstep Pickup: Request a morning or afternoon pickup for wet, dry, hazardous, bulky, or e-waste (max 2 open pickups). If a scheduled slot passes uncollected, SWMS automatically marks it Missed and opens a linked complaint.';
  }
  return 'I am the read-only SWMS Assistant. Ask me which bin an item belongs in, how QR bin reporting works, pickup rules, or a summary of your own active reports and pickups.';
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, aiConfigured: Boolean(ai) });
});

// Multimodal Waste Photo Analyzer (Gemini Vision with 8s timeout & strict JSON validation)
app.post('/api/ai/analyze-waste', async (req, res) => {
  const startedAt = Date.now();
  const { imageBase64, mimeType, note } = req.body ?? {};

  if (!imageBase64 || typeof imageBase64 !== 'string') {
    res.status(400).json({ error: 'Image data is required.' });
    return;
  }

  if (!ai) {
    res.json({
      available: false,
      category: 'mixed_uncertain',
      confidence: 'low',
      hazard: false,
      visible_items: [],
      reason: 'AI suggestion not available right now — please choose the category manually.',
      latencyMs: Date.now() - startedAt,
      model: 'unavailable-fallback',
    });
    return;
  }

  const cleanBase64 = imageBase64.replace(/^data:[^;]+;base64,/, '');
  const safeMime =
    typeof mimeType === 'string' && /^image\/(jpeg|jpg|png|webp)$/i.test(mimeType)
      ? mimeType.replace('jpg', 'jpeg')
      : 'image/jpeg';

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const interaction = await Promise.race([
      ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction:
          'You are a careful municipal waste classification assistant in India. Classify ONLY what is visibly present in the photo. Never guess location, people, or identities. Prefer "mixed_uncertain" with "low" confidence whenever the photo is blurry or ambiguous. Set hazard=true for syringes, needles, blood-stained items, medicines, chemicals, batteries, broken glass, or unknown containers. Return concise JSON only.',
        input: [
          {
            type: 'image',
            mime_type: safeMime,
            data: cleanBase64,
          },
          {
            type: 'text',
            text: `Classify the visible waste into one category: wet, dry, biomedical, hazardous, e_waste, or mixed_uncertain.${note ? ` Extra context (no PII): ${String(note).slice(0, 120)}` : ''}`,
          },
        ],
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              category: {
                type: 'string',
                enum: ['wet', 'dry', 'biomedical', 'hazardous', 'e_waste', 'mixed_uncertain'],
              },
              confidence: {
                type: 'string',
                enum: ['high', 'medium', 'low'],
              },
              hazard: { type: 'boolean' },
              visible_items: {
                type: 'array',
                items: { type: 'string' },
              },
              reason: { type: 'string' },
            },
            required: ['category', 'confidence', 'hazard', 'visible_items', 'reason'],
          },
        },
        generation_config: { thinking_level: 'low' },
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('AI timeout (8s)')), 8000),
      ),
    ]);

    clearTimeout(timeoutId);

    const raw = interaction.output_text?.trim() || '{}';
    const parsed = JSON.parse(raw);

    const category = VALID_CATEGORIES.has(parsed.category)
      ? parsed.category
      : 'mixed_uncertain';
    const confidence = ['high', 'medium', 'low'].includes(parsed.confidence)
      ? parsed.confidence
      : 'low';
    const hazard = Boolean(parsed.hazard);
    const visible_items = Array.isArray(parsed.visible_items)
      ? parsed.visible_items.slice(0, 6).map((s: unknown) => String(s).slice(0, 40))
      : [];
    const reason =
      typeof parsed.reason === 'string' && parsed.reason.trim().length > 0
        ? parsed.reason.trim().slice(0, 180)
        : 'Classified from visible items; please verify before submitting.';

    res.json({
      available: true,
      category,
      confidence,
      hazard,
      visible_items,
      reason,
      latencyMs: Date.now() - startedAt,
      model: 'gemini-helium',
    });
  } catch (err) {
    console.error('Waste analyze error:', err instanceof Error ? err.message : err);
    res.json({
      available: false,
      category: 'mixed_uncertain',
      confidence: 'low',
      hazard: false,
      visible_items: [],
      reason: 'AI suggestion timed out or was unavailable — please choose the category manually.',
      latencyMs: Date.now() - startedAt,
      model: 'gemini-helium',
    });
  }
});

// SWMS Read-Only Assistant (English & Hindi, grounded in caller's own scoped summary)
app.post('/api/ai/ask', async (req, res) => {
  const { message, lang = 'en', userContext } = req.body ?? {};
  const question = typeof message === 'string' ? message.trim().slice(0, 600) : '';

  if (!question) {
    res.status(400).json({ error: 'Message is required.' });
    return;
  }

  const normalizedLang: 'en' | 'hi' = lang === 'hi' ? 'hi' : 'en';

  if (!ai) {
    res.json({
      reply: fallbackHelpAnswer(question, normalizedLang),
      source: 'builtin-help',
      model: 'help-fallback',
    });
    return;
  }

  const safeContext =
    userContext && typeof userContext === 'object'
      ? JSON.stringify({
          role: String(userContext.role || 'public').slice(0, 32),
          orgName: String(userContext.orgName || 'Public').slice(0, 80),
          ownSummary: String(userContext.ownSummary || 'No signed-in personal records.').slice(0, 1200),
        })
      : 'Public visitor (not signed in).';

  try {
    const interaction = await Promise.race([
      ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction: `You are the friendly, concise, READ-ONLY SWMS (Smart Waste Management System) Assistant.
Answer in ${normalizedLang === 'hi' ? 'clear Hindi (Devanagari)' : 'clear everyday English'} (match the user's language if they write in Hindi or English).
Rules:
1. You NEVER change a case, assign a worker, schedule a pickup, or close a report. Always clarify if asked to take action.
2. Only share personal record summaries explicitly provided in Caller Context below; never invent statuses or expose other people's data.
3. For waste segregation follow MoEFCC SWM Rules 2016: Wet (Green bin), Dry (Blue bin), Domestic Hazardous/Biomedical (Red bin), E-waste (authorised collection/pickup).
4. Keep replies short (2–4 sentences, plain text, no markdown bloat).
5. Mention the relevant screen/section when helpful (e.g. Report an issue, Awareness guide, Pickups, My Reports).

Caller Context:
${safeContext}`,
        input: question,
        generation_config: { thinking_level: 'low' },
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Assistant timeout')), 9000),
      ),
    ]);

    const reply = interaction.output_text?.trim() || fallbackHelpAnswer(question, normalizedLang);
    res.json({
      reply,
      source: 'gemini',
      model: 'gemini-helium',
    });
  } catch (err) {
    console.error('Assistant error:', err instanceof Error ? err.message : err);
    res.json({
      reply: fallbackHelpAnswer(question, normalizedLang),
      source: 'builtin-help',
      model: 'help-fallback',
    });
  }
});

// Mount Vite in dev or serve built assets in production
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found' });
        return;
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SWMS server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
