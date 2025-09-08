import { Router } from 'express';
import { uploadSingle } from '../config/multer';
import {
  uploadImage,
  resizeImageController,
  getOriginalImage,
} from '../controllers/image.controller';

const router = Router();

router.post('/upload', uploadSingle('image'), uploadImage);
router.get('/:filename', getOriginalImage);
router.get('/resize/:filename', resizeImageController);

export const imageRoutes = router;
