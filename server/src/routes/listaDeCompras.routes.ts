import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth';
import {
  getAll,
  getById,
  create,
  update,
  remove,
} from '../controllers/listaDeCompras.controller';

const router = Router();

// Todas as rotas requerem autenticação
router.use(authenticate);

// Validações
const createUpdateValidation = [
  body('nomeItem').trim().notEmpty().withMessage('Nome do item é obrigatório'),
  body('quantidade')
    .isInt({ min: 1 })
    .withMessage('Quantidade deve ser um número maior que zero'),
  body('tipo')
    .isIn(['semanal', 'mensal', 'a-cada-2-semanas', 'outro'])
    .withMessage('Tipo inválido'),
  body('dataProximaCompra')
    .isISO8601()
    .withMessage('Data da próxima compra deve ser uma data válida'),
];

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', createUpdateValidation, create);
router.put('/:id', createUpdateValidation, update);
router.delete('/:id', remove);

export default router;

