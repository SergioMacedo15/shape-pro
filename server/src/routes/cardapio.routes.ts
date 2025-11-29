import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth';
import {
  getAll,
  getHoje,
  getById,
  create,
  update,
  remove,
} from '../controllers/cardapio.controller';

const router = Router();

// Todas as rotas requerem autenticação
router.use(authenticate);

// Validações
const itemValidation = [
  body('nomeItem').trim().notEmpty().withMessage('Nome do item é obrigatório'),
  body('quantidade')
    .isInt({ min: 1 })
    .withMessage('Quantidade deve ser um número maior que zero'),
  body('tipo')
    .isIn(['carne', 'vegetal', 'legume', 'outro'])
    .withMessage('Tipo inválido'),
];

const createUpdateValidation = [
  body('nomeCardapio')
    .trim()
    .notEmpty()
    .withMessage('Nome do cardápio é obrigatório'),
  body('itens')
    .isArray({ min: 1 })
    .withMessage('Cardápio deve ter pelo menos um item'),
  body('itens.*').custom((item) => {
    if (!item.nomeItem || !item.quantidade || !item.tipo) {
      throw new Error('Cada item deve ter nomeItem, quantidade e tipo');
    }
    if (!['carne', 'vegetal', 'legume', 'outro'].includes(item.tipo)) {
      throw new Error('Tipo inválido para item');
    }
    return true;
  }),
  body('dataServida')
    .isISO8601()
    .withMessage('Data servida deve ser uma data válida'),
];

router.get('/', getAll);
router.get('/hoje', getHoje);
router.get('/:id', getById);
router.post('/', createUpdateValidation, create);
router.put('/:id', createUpdateValidation, update);
router.delete('/:id', remove);

export default router;

