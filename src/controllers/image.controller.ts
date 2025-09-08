import { Request, Response } from 'express';
import { resizeImageService } from '../services/image.service';
import path from 'path';

export const uploadImage = (req: Request, res: Response) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  res.status(200).json({
    message: 'Image uploaded successfully',
    file: req.file.filename,
  });
};

export const getOriginalImage = (req: Request, res: Response) => {
  const { filename } = req.params;
  const filePath = path.join(__dirname, '../../uploads', filename);

  res.sendFile(filePath, (err) => {
    if (err) {
      console.error('Error serving file:', err);
      res.status(404).json({ error: 'Image not found', path: filePath });
    }
  });
};

// GET with query params: /api/images/resize/:filename?width=300&height=300
export const resizeImageController = async (req: Request, res: Response) => {
  const { filename } = req.params;
  const width = parseInt(req.query.width as string) || 300;
  const height = parseInt(req.query.height as string) || 300;

  try {
    const inputPath = path.join(__dirname, '../../uploads', filename);
    const imageBuffer = await resizeImageService(inputPath, width, height);

    // Set appropriate headers for image response
    res.set('Content-Type', 'image/jpeg');
    res.set('Content-Length', imageBuffer.length.toString());
    res.send(imageBuffer);
  } catch (err) {
    console.error('Error in resizeImageController:', err);
    res.status(500).json({
      error: 'Error processing image',
      message: err instanceof Error ? err.message : 'Unknown error',
    });
  }
};
