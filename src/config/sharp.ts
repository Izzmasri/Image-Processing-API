import sharp from 'sharp';
import path from 'path';

export const resizeImage = async (
  filePath: string,
  width: number,
  height: number
): Promise<Buffer> => {
  try {
    const absolutePath = path.resolve(filePath);

    const buffer = await sharp(absolutePath).resize(width, height).toBuffer();
    return buffer;
  } catch (error) {
    console.error('Error in resizeImage:', error);
    throw error;
  }
};
