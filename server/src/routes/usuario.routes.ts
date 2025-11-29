import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth';
import { getMe, updateMe, deleteMe } from '../controllers/usuario.controller';

const router = Router();

// Todas as rotas requerem autenticação
router.use(authenticate);

// Validações para atualização
const updateValidation = [
  body('nome').optional().trim().notEmpty().withMessage('Nome não pode estar vazio'),
  body('password')
    .optional()
    .isLength({ min: 6 })
    .withMessage('Senha deve ter no mínimo 6 caracteres'),
];

router.get('/me', getMe);
router.put('/me', updateValidation, updateMe);
router.delete('/me', deleteMe);

export default router;

