// backend/src/services/openai.service.js
import fs from 'fs';
import OpenAI from 'openai';
import chunkText from '../utils/chunkText.js';
import { saveChunkRecord, updateChunkPineconeId } from './mysql.service.js';
import { saveEmbeddings } from './pinecone.service.js';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function processFile(filePath, fileId) {
  const content = fs.readFileSync(filePath, 'utf8');
  const chunks = chunkText(content, 500);

  for (const chunk of chunks) {
    const embedding = await openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: chunk
    });

    // Guardar chunk en MySQL
    const chunkId = await saveChunkRecord({
      fileId,
      chunkText: chunk,
      pineconeId: null
    });

    const pineconeId = `chunk-${chunkId}-${Date.now()}`;

    // Guardar en Pinecone
    await saveEmbeddings(pineconeId, embedding.data[0].embedding, chunk);

    // Actualizar pineconeId en MySQL
    await updateChunkPineconeId(chunkId, pineconeId);
  }
}
