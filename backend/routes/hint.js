const express = require('express');
const router = express.Router();
const OpenAI = require('openai');
require('dotenv').config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || process.env.LLM_API_KEY,
});

// POST /api/hint
router.post('/hint', async (req, res) => {
  const { question, userQuery, schema } = req.body;
  if (!question || !userQuery || !schema) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }

  // Prompt engineering: Only provide a hint, not a solution
  const prompt = `You are an SQL tutor. The student is working on this assignment: "${question}".\n\nThe database schema is: ${schema}.\n\nThe student's current SQL query is: ${userQuery}.\n\nGive a helpful hint to guide the student, but do NOT provide the full solution or the exact query. Focus on what the student should think about or check. Be concise and encouraging.`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are a helpful SQL tutor.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 100,
      temperature: 0.7
    });
    const hint = completion.choices[0].message.content.trim();
    res.json({ hint });
  } catch (error) {
    res.status(500).json({ error: error.message || 'LLM API error.' });
  }
});

module.exports = router;
