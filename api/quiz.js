import { GoogleGenAI, Type } from '@google/genai';

function buildFallbackQuiz(title, author, category, description, questionCount) {
  const cleanDesc = (description || '').trim();
  const basePool = [
    {
      question: `«${title}» kitobining muallifi kim?`,
      options: [author || 'Noma’lum muallif', 'Alisher Navoiy', 'Erkin Vohidov', 'Chingiz Aytmatov'],
      correctIndex: 0,
      explanation: `Kitob muallifi: ${author || 'ko‘rsatilmagan'}.`,
    },
    {
      question: `«${title}» asari qaysi toifa (janr)ga kiradi?`,
      options: [category || 'Badiiy adabiyot', 'Fizika qo‘llanmasi', 'Huquq kodeksi', 'Kulinariya'],
      correctIndex: 0,
      explanation: `Ushbu kitob «${category || 'Badiiy adabiyot'}» toifasiga mansub.`,
    },
    {
      question: `«${title}» asarini o‘qishda asosiy g‘oya nimaga qaratilgan?`,
      options: [
        cleanDesc
          ? cleanDesc.slice(0, 90) + (cleanDesc.length > 90 ? '…' : '')
          : 'Insoniy qadriyatlar, bilim va hayotiy tajribani boyitish',
        'Faqat matematik formulalarni yodlash',
        'Avtomobil ta’mirlash qoidalari',
        'Sport musobaqalari jadvali',
      ],
      correctIndex: 0,
      explanation: `Asarning asosiy mazmuni: ${cleanDesc || 'kitobning bosh mavzusi bilan bog‘liq'}.`,
    },
  ];

  const questions = [];
  for (let i = 0; i < questionCount; i++) {
    const tpl = basePool[i % basePool.length];
    const suffix = i >= basePool.length ? ` (${i + 1}-savol)` : '';
    const seen = new Set();
    const opts = tpl.options.map((opt, idx) => {
      let val = String(opt).trim() || `Variant ${idx + 1}`;
      if (seen.has(val.toLowerCase())) val = `${val} (${idx + 1})`;
      seen.add(val.toLowerCase());
      return val;
    });
    questions.push({
      id: `q_${i + 1}`,
      question: `${tpl.question}${suffix}`,
      options: opts,
      correctIndex: tpl.correctIndex,
      explanation: tpl.explanation,
    });
  }
  return questions;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { return res.status(400).json({ error: 'Invalid JSON' }); }
  }
  body = body || {};

  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const author = typeof body.author === 'string' ? body.author.trim() : '';
  const category = typeof body.category === 'string' ? body.category.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const rawPages = Number(body.pageCount);

  if (!title) {
    return res.status(400).json({ error: 'Kitob nomi ko‘rsatilmagan.' });
  }

  const pageCount = Number.isFinite(rawPages) && rawPages >= 1 ? Math.min(3000, Math.round(rawPages)) : 100;
  const questionCount = Math.max(1, Math.min(50, Math.floor(pageCount / 20)));

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return res.status(200).json({
      pageCount,
      questionCount,
      pointsPerCorrect: 2,
      questions: buildFallbackQuiz(title, author, category, description, questionCount),
    });
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const prompt = [
    `Sen o‘zbek tilidagi adabiyot va kitobxonlik bo‘yicha test tuzuvchi mutaxassissan.`,
    `Quyidagi kitobni o‘qib tugatgan kitobxon bilimini tekshirish uchun aynan ${questionCount} ta mantiqiy, aniq va mazmunli test savolini O‘ZBEK TILIDA tuz:`,
    `- Kitob nomi: "${title}"`,
    `- Muallif: "${author || 'Noma’lum'}"`,
    `- Toifa / janr: "${category || 'Badiiy adabiyot'}"`,
    `- Sahifalar soni: ${pageCount} bet (har 20 bet uchun 1 ta savol = ${questionCount} ta savol)`,
    description ? `- Qisqacha tavsif: "${description}"` : '',
    ``,
    `Talablar:`,
    `1. Savollar soni ANIQ ${questionCount} ta bo‘lsin.`,
    `2. Agar asar mashhur o‘zbek yoki jahon adabiyoti asari bo‘lsa, asar qahramonlari, syujet voqealari, g‘oyasi va muhim detallari haqida savollar tuz.`,
    `3. Agar kitob kamroq tanilgan bo‘lsa, uning nomi, muallifi, janri va berilgan tavsifi mazmuni asosida savollar tuz — faktlarni uydirma.`,
    `4. Har bir savolning 4 ta varianti bo‘lsin, faqat 1 tasi to‘g‘ri (correctIndex: 0..3).`,
    `5. Har bir savol uchun qisqa "explanation" (izoh) yoz.`,
  ].filter(Boolean).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        temperature: 0.4,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                },
                required: ['question', 'options', 'correctIndex', 'explanation'],
              },
            },
          },
          required: ['questions'],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    const valid = (parsed.questions || [])
      .filter((q) => q && typeof q.question === 'string' && Array.isArray(q.options) && q.options.length >= 2)
      .slice(0, questionCount)
      .map((q, idx) => {
        const opts = q.options.slice(0, 4).map((o) => String(o));
        while (opts.length < 4) opts.push(`Variant ${opts.length + 1}`);
        const cIdx = typeof q.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex < opts.length ? Math.floor(q.correctIndex) : 0;
        return {
          id: `q_${idx + 1}`,
          question: String(q.question).trim(),
          options: opts,
          correctIndex: cIdx,
          explanation: String(q.explanation || 'Asar mazmuniga ko‘ra to‘g‘ri javob.').trim(),
        };
      });

    const finalQuestions = valid.length >= questionCount
      ? valid
      : [...valid, ...buildFallbackQuiz(title, author, category, description, questionCount - valid.length)];

    return res.status(200).json({
      pageCount,
      questionCount,
      pointsPerCorrect: 2,
      questions: finalQuestions.slice(0, questionCount),
    });
  } catch (err) {
    return res.status(200).json({
      pageCount,
      questionCount,
      pointsPerCorrect: 2,
      questions: buildFallbackQuiz(title, author, category, description, questionCount),
    });
  }
}
