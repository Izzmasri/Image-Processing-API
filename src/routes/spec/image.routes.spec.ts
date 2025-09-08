import request from 'supertest';
import app from '../../app';

describe('Image Routes', () => {
  it('should return 404 for non-existing image', async () => {
    const res = await request(app).get('/api/images/original/notfound.jpg');
    expect(res.status).toBe(404);
  });
});
