import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database';

// Carregar variáveis de ambiente
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Conectar ao MongoDB
connectDB();

// Iniciar Cron Jobs
import { startCronJobs } from './services/cron.service';
startCronJobs();

// Rotas
import authRoutes from './routes/auth.routes';
import usuarioRoutes from './routes/usuario.routes';
import listaDeComprasRoutes from './routes/listaDeCompras.routes';
import cardapioRoutes from './routes/cardapio.routes';
import compraFeitaRoutes from './routes/compraFeita.routes';
import notificacaoRoutes from './routes/notificacao.routes';

app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/listas-de-compras', listaDeComprasRoutes);
app.use('/api/cardapios', cardapioRoutes);
app.use('/api/compras-feitas', compraFeitaRoutes);
app.use('/api/notificacoes', notificacaoRoutes);

// Middleware de tratamento de erros
import { errorHandler, notFound } from './middleware/errorHandler';

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

