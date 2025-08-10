import { Pinecone } from '@pinecone-database/pinecone';
import 'dotenv/config';

const client = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const index = client.Index(process.env.PINECONE_INDEX_NAME);

export async function saveEmbeddings(id, vector, text) {
  await index.upsert([
    {
      id,
      values: vector,
      metadata: { text }
    }
  ]);
}

export async function searchSimilar(queryVector) {
  const results = await index.query({
    vector: queryVector,
    topK: 5,
    includeMetadata: true
  });
  return results.matches.map(match => match.metadata.text);
}
