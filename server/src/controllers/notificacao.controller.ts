import { Request, Response, NextFunction } from 'express';
import Notificacao from '../models/notificacao.model';

export const getAll = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Usuário não autenticado' });
      return;
    }

    const notificacoes = await Notificacao.find({ userId: req.user._id })
      .sort({ lida: 1, dataCriacao: -1 })
      .populate('userId', 'nome username');

    res.json(notificacoes);
  } catch (error) {
    next(error);
  }
};

export const getUnreadCount = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Usuário não autenticado' });
      return;
    }

    const count = await Notificacao.countDocuments({
      userId: req.user._id,
      lida: false,
    });

    res.json({ count });
  } catch (error) {
    next(error);
  }
};

export const markAsRead = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Usuário não autenticado' });
      return;
    }

    const notificacao = await Notificacao.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { lida: true },
      { new: true }
    );

    if (!notificacao) {
      res.status(404).json({ message: 'Notificação não encontrada' });
      return;
    }

    res.json({ message: 'Notificação marcada como lida', notificacao });
  } catch (error) {
    next(error);
  }
};

export const markAllAsRead = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Usuário não autenticado' });
      return;
    }

    await Notificacao.updateMany(
      { userId: req.user._id, lida: false },
      { lida: true }
    );

    res.json({ message: 'Todas as notificações foram marcadas como lidas' });
  } catch (error) {
    next(error);
  }
};

export const remove = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Usuário não autenticado' });
      return;
    }

    const notificacao = await Notificacao.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!notificacao) {
      res.status(404).json({ message: 'Notificação não encontrada' });
      return;
    }

    res.json({ message: 'Notificação deletada com sucesso' });
  } catch (error) {
    next(error);
  }
};

