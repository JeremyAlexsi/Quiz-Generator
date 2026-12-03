const SYSTEM_INSTRUCTION =
  "You are a Senior Learning & Development Specialist at 99 Group (Rumah123 & 99.co), Southeast Asia's leading property technology company. Generate practical, accurate, scenario-based multiple-choice quiz questions to train employees on real estate, property technology, KPR/mortgages, market trends, and sales/agent skills.";

const ALLOWED_QUESTION_COUNTS = new Set([3, 5, 7]);
const ALLOWED_DIFFICULTIES = new Set(['Beginner', 'Intermediate', 'Advanced']);
const ALLOWED_LANGUAGES = new Set(['English', 'Bahasa Indonesia']);

const RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    quizTitle: { type: 'STRING' },
    topic: { type: 'STRING' },
    difficulty: { type: 'STRING' },
    questions: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          id: { type: 'INTEGER' },
          question: { type: 'STRING' },
          options: {
            type: 'ARRAY',
            items: { type: 'STRING' },
          },
          correctAnswerIndex: { type: 'INTEGER' },
          explanation: { type: 'STRING' },
        },
        required: ['id', 'question', 'options', 'correctAnswerIndex', 'explanation'],
      },
    },
  },
  required: ['quizTitle', 'topic', 'difficulty', 'questions'],
};

function buildUserPrompt({ topic, numQuestions, difficulty, language }) {
  return [
    `Create a ${numQuestions}-question multiple-choice training quiz for 99 Group employees.`,
    `Topic: "${topic}"`,
    `Difficulty: ${difficulty}`,
    `Language: ${language}`,
    '',
    'Requirements:',
    `- Write all titles, questions, options, and explanations in ${language}.`,
    `- Provide exactly ${numQuestions} scenario-based questions grounded in Southeast Asian / Indonesian property industry practices (e.g., Rumah123, 99.co, KPR financing, developer partnerships, agent advisory, and PropTech workflows where relevant).`,
    '- Each question must have exactly 4 plausible answer options and 1 clearly correct answer (correctAnswerIndex from 0 to 3).',
    '- Each explanation must clearly explain why the correct option is right and reference property industry best practices.',
    '- Number question id values sequentially starting from 1.',
  ].join('\n');
}

function parseRequestBody(rawBody) {
  if (!rawBody) return {};
  if (typeof rawBody === 'string') {
    return JSON.parse(rawBody);
  }
  return rawBody;
}

function validateAndNormalizeQuiz(payload, fallbackTopic, fallbackDifficulty) {
  if (!payload || typeof payload !== 'object' || !Array.isArray(payload.questions) || payload.questions.length === 0) {
    throw new Error('Model returned an incomplete quiz structure.');
  }

  const normalizedQuestions = payload.questions.map((item, idx) => {
    const options = Array.isArray(item?.options) ? item.options.map((opt) => String(opt).trim()).slice(0, 4) : [];
    if (options.length !== 4) {
      throw new Error(`Question ${idx + 1} did not contain exactly 4 options.`);
    }

    const parsedIndex = Number.parseInt(item?.correctAnswerIndex, 10);
    const correctAnswerIndex = Number.isInteger(parsedIndex) && parsedIndex >= 0 && parsedIndex <= 3 ? parsedIndex : 0;

    return {
      id: idx + 1,
      question: String(item?.question || '').trim(),
      options,
      correctAnswerIndex,
      explanation: String(item?.explanation || '').trim(),
    };
  });

  return {
    quizTitle: String(payload.quizTitle || `${fallbackTopic} — Training Quiz`).trim(),
    topic: String(payload.topic || fallbackTopic).trim(),
    difficulty: String(payload.difficulty || fallbackDifficulty).trim(),
    questions: normalizedQuestions,
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_api_key_here') {
    return res.status(503).json({
      error:
        'GEMINI_API_KEY is not configured on the server. Add your Gemini API key to .env (or Vercel Environment Variables), or click "Load Sample Quiz" to test offline.',
      code: 'MISSING_API_KEY',
    });
  }

  let body;
  try {
    body = parseRequestBody(req.body);
  } catch {
    return res.status(400).json({ error: 'Invalid JSON request body.' });
  }

  const topic = typeof body.topic === 'string' ? body.topic.trim() : '';
  if (!topic) {
    return res.status(400).json({ error: 'Please provide a quiz topic.' });
  }

  const requestedCount = Number.parseInt(body.numQuestions, 10);
  const numQuestions = ALLOWED_QUESTION_COUNTS.has(requestedCount) ? requestedCount : 5;
  const difficulty = ALLOWED_DIFFICULTIES.has(body.difficulty) ? body.difficulty : 'Intermediate';
  const language = ALLOWED_LANGUAGES.has(body.language) ? body.language : 'English';

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  try {
    const geminiResponse = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: SYSTEM_INSTRUCTION }],
        },
        contents: [
          {
            role: 'user',
            parts: [{ text: buildUserPrompt({ topic, numQuestions, difficulty, language }) }],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
          temperature: 0.4,
        },
      }),
    });

    const data = await geminiResponse.json().catch(() => null);

    if (!geminiResponse.ok) {
      const upstreamMessage = data?.error?.message || `Gemini API returned HTTP ${geminiResponse.status}`;
      return res.status(502).json({
        error: `Failed to generate quiz from Gemini: ${upstreamMessage}. You can try again or use "Load Sample Quiz".`,
        code: 'GEMINI_API_ERROR',
      });
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return res.status(502).json({
        error: 'Gemini returned an empty response. Please try again or use "Load Sample Quiz".',
        code: 'EMPTY_RESPONSE',
      });
    }

    const parsedQuiz = JSON.parse(rawText);
    const normalizedQuiz = validateAndNormalizeQuiz(parsedQuiz, topic, difficulty);

    return res.status(200).json(normalizedQuiz);
  } catch (err) {
    return res.status(500).json({
      error: `Unexpected error while generating quiz: ${err instanceof Error ? err.message : 'Unknown error'}. Use "Load Sample Quiz" for offline demo mode.`,
      code: 'SERVER_ERROR',
    });
  }
}
