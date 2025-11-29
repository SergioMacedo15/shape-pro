import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import Cardapio from '../models/cardapio.model';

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

    const cardapios = await Cardapio.find({ userId: req.user._id })
      .sort({ dataServida: -1 })
      .populate('userId', 'nome username');

    res.json(cardapios);
  } catch (error) {
    next(error);
  }
};

export const getHoje = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Usuário não autenticado' });
      return;
    }

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const amanha = new Date(hoje);
    amanha.setDate(amanha.getDate() + 1);

    const cardapio = await Cardapio.findOne({
      userId: req.user._id,
      dataServida: {
        $gte: hoje,
        $lt: amanha,
      },
    }).populate('userId', 'nome username');

    if (!cardapio) {
      res.status(404).json({ message: 'Nenhum cardápio encontrado para hoje' });
      return;
    }

    res.json(cardapio);
  } catch (error) {
    next(error);
  }
};

export const getById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Usuário não autenticado' });
      return;
    }

    const cardapio = await Cardapio.findOne({
      _id: req.params.id,
      userId: req.user._id,
    }).populate('userId', 'nome username');

    if (!cardapio) {
      res.status(404).json({ message: 'Cardápio não encontrado' });
      return;
    }

    res.json(cardapio);
  } catch (error) {
    next(error);
  }
};

export const create = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    if (!req.user) {
      res.status(401).json({ message: 'Usuário não autenticado' });
      return;
    }

    const cardapio = await Cardapio.create({
      ...req.body,
      userId: req.user._id,
    });

    res.status(201).json(cardapio);
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      res.status(400).json({ message: error.message });
      return;
    }
    next(error);
  }
};

export const update = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    if (!req.user) {
      res.status(401).json({ message: 'Usuário não autenticado' });
      return;
    }

    const cardapio = await Cardapio.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!cardapio) {
      res.status(404).json({ message: 'Cardápio não encontrado' });
      return;
    }

    res.json(cardapio);
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      res.status(400).json({ message: error.message });
      return;
    }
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

    const cardapio = await Cardapio.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!cardapio) {
      res.status(404).json({ message: 'Cardápio não encontrado' });
      return;
    }

    res.json({ message: 'Cardápio deletado com sucesso' });
  } catch (error) {
    next(error);
  }
};

