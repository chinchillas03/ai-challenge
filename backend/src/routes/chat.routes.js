import express from 'express';
import OpenAI from 'openai';
import { searchSimilar } from '../services/pinecone.service.js';

const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post('/', async (req, res) => {
  try {
    const { input } = req.body;
    console.log(`Pregunta: ${input}`);

    const embedding = await openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: input
    });

    const relevantTexts = await searchSimilar(embedding.data[0].embedding);

    const prompt = `Eres un asistente que responde usando solo el contexto proporcionado.Si no sabes la respuesta, indica que no está en la base de conocimiento.
    Contexto: ${relevantTexts.join("\n")}
    Pregunta: ${input}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'Eres un asistente útil y preciso' },
        { role: 'user', content: prompt }
      ]
    });

    res.json({ answer: completion.choices[0].message.content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al procesar la pregunta' });
  }
});

export default router;
