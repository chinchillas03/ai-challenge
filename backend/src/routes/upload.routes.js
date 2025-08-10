import express from 'express';
import multer from 'multer';
import path from 'path';
import { processFile } from '../services/openai.service.js';
import { saveFileRecord, markFileProcessed } from '../services/mysql.service.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/', upload.single('file'), async (req, res) => {
  try {
    const fileId = await saveFileRecord({
      filename: req.file.filename,
      originalName: req.file.originalname,
      sizeBytes: req.file.size
    });
    await processFile(path.join('uploads', req.file.filename), fileId);
    await markFileProcessed(fileId);
    res.json({ message: 'Archivo procesado y guardado en Pinecone', fileId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error procesando el archivo' });
  }
});

export default router;
