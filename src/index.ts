import express from 'express';
import cors from 'cors';
import { connectDatabase } from './config/database';
import { env } from './config/env';
import productoRoutes from './routes/producto.routes';
import './models/producto.model';
import { errorHandler } from './middleware/errorhandler';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';

const app = express();
// Seguridad
app.use(helmet());

// Limite de peticiones
const limiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minuto
    max: 100, // Máximo 100 requests por minuto
    message: {
        ok: false,
        status: 429,
        message: "Demasiadas peticiones, intenta nuevamente más tarde."
    }
});
app.use(limiter);

app.use(cors());
app.use(express.json());


app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.use('/api/productos', productoRoutes)

app.use(errorHandler);


async function startServer() {
    await connectDatabase();
    app.listen(env.PORT, () => {
        console.log(` Servidor en http://localhost:${env.PORT}`)
    });
}

startServer();
