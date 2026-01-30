import 'dotenv/config';

import express from 'express';
import cors from 'cors';

import { produtosRoutes } from './routes/produtosRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    ok: true,
    message: 'Produtos API (Node + Express + TS + Prisma)',
    endpoints: ['/produtos'],
  });
});

app.use(produtosRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

// eslint-disable-next-line no-console
app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
  // Handler de erro simples para a turma
  console.error(err);
  res.status(500).json({ erro: 'Erro interno' });
});

const port = Number(process.env.PORT) || 3000;

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`API rodando em http://localhost:${port}`);
});
