import path from 'path';
import { resizeImageService } from '../image.service';

describe('Image Service', () => {
  it('should resize an image and save it', async () => {
    const testImage = path.join(__dirname, '../../../uploads/fjord.jpg');

    const buffer = await resizeImageService(testImage, 200, 200);

    expect(buffer).toBeInstanceOf(Buffer);
    expect(buffer.length).toBeGreaterThan(0);
  });
});
