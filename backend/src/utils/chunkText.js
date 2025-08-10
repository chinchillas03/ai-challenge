export default function chunkText(text, size) {
  const words = text.split(' ');
  const chunks = [];
  let chunk = [];

  for (const word of words) {
    chunk.push(word);
    if (chunk.length >= size) {
      chunks.push(chunk.join(' '));
      chunk = [];
    }
  }
  if (chunk.length > 0) chunks.push(chunk.join(' '));
  return chunks;
}