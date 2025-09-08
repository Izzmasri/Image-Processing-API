import express from 'express';
import { imageRoutes } from './routes/image.routes';

const app = express();
app.use(express.json());

app.use('/api/v1', imageRoutes);

export default app;
