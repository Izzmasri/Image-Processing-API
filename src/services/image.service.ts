import { resizeImage } from '../config/sharp';

export const resizeImageService = async (
  filePath: string,
  width: number,
  height: number
): Promise<Buffer> => {
  return resizeImage(filePath, width, height);
};
