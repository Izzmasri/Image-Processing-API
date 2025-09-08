import multer from 'multer';
import path from 'path';

const destDirectory = path.join(__dirname, '../../uploads');
const fileUpload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, destDirectory);
    },
    filename: (req, file, cb) => {
      // Keep the original filename but clean it up
      const originalName = file.originalname.replace(/[^\w\d.-]/g, '_'); // Replace special chars with underscore
      cb(null, originalName);
    },
  }),
  limits: {
    fileSize: 1024 * 1024 * 5, // 5MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('The file type is not supported. Only images are allowed.'));
    }
  },
});

export const uploadSingle = (fieldName: string) => fileUpload.single(fieldName);
export const uploadMultiple = (fieldName: string, maxCount: number) =>
  fileUpload.array(fieldName, maxCount);
