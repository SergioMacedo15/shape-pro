import { Router } from 'express';
import { body } from 'express-validator';
import { register, login } from '../controllers/auth.controller';

const router = Router();

// Validações para registro
const registerValidation = [
  body('nome').trim().notEmpty().withMessage('Nome é obrigatório'),
  body('username')
    .trim()
    .notEmpty()
    .withMessage('Username é obrigatório')
    .isLength({ min: 3 })
    .withMessage('Username deve ter no mínimo 3 caracteres'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Senha deve ter no mínimo 6 caracteres'),
];

// Validações para login
const loginValidation = [
  body('username').trim().notEmpty().withMessage('Username é obrigatório'),
  body('password').notEmpty().withMessage('Senha é obrigatória'),
];

router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);

export default router;

