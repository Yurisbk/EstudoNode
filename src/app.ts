import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import productRoutes from './routes/product.routes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

// Middlewares comuns
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Rotas da API
app.use('/api/products', productRoutes);

// Middleware global de tratamento de erros
app.use(errorHandler);

export default app;
