import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import {
  getAll,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  remove,
} from '../controllers/notificacao.controller';

const router = Router();

// Todas as rotas requerem autenticação
router.use(authenticate);

router.get('/', getAll);
router.get('/unread-count', getUnreadCount);
router.put('/:id/marcar-lida', markAsRead);
router.put('/marcar-todas-lidas', markAllAsRead);
router.delete('/:id', remove);

export default router;

