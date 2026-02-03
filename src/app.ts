import express, { Application } from 'express';
import cors from 'cors';
import orderRoutes from './routes/order.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';

const app: Application = express();

app.use(cors());
app.use(express.json());

app.use('/api/orders', orderRoutes);

app.use(errorHandler);

export default app;