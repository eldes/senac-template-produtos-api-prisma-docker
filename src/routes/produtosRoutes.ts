import { Router } from 'express';

import {
  atualizar,
  criar,
  listar,
  obter,
  remover,
} from '../controllers/produtosController.js';

export const produtosRoutes = Router();

// /produtos
produtosRoutes.get('/produtos', listar);
produtosRoutes.get('/produtos/:id', obter);
produtosRoutes.post('/produtos', criar);
produtosRoutes.put('/produtos/:id', atualizar);
produtosRoutes.delete('/produtos/:id', remover);
