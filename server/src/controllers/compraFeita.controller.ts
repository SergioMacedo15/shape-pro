import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import CompraFeita from '../models/compraFeita.model';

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

    const compras = await CompraFeita.find({ userId: req.user._id })
      .sort({ dataCompra: -1 })
      .populate('userId', 'nome username');

    res.json(compras);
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

    const compra = await CompraFeita.findOne({
      _id: req.params.id,
      userId: req.user._id,
    }).populate('userId', 'nome username');

    if (!compra) {
      res.status(404).json({ message: 'Compra não encontrada' });
      return;
    }

    res.json(compra);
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

    const compra = await CompraFeita.create({
      ...req.body,
      userId: req.user._id,
    });

    res.status(201).json(compra);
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

    const compra = await CompraFeita.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!compra) {
      res.status(404).json({ message: 'Compra não encontrada' });
      return;
    }

    res.json(compra);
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

    const compra = await CompraFeita.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!compra) {
      res.status(404).json({ message: 'Compra não encontrada' });
      return;
    }

    res.json({ message: 'Compra deletada com sucesso' });
  } catch (error) {
    next(error);
  }
};

