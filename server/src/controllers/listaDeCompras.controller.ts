import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import ListaDeCompras from '../models/listaDeCompras.model';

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

    const listas = await ListaDeCompras.find({ userId: req.user._id })
      .sort({ dataProximaCompra: 1 })
      .populate('userId', 'nome username');

    res.json(listas);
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

    const lista = await ListaDeCompras.findOne({
      _id: req.params.id,
      userId: req.user._id,
    }).populate('userId', 'nome username');

    if (!lista) {
      res.status(404).json({ message: 'Lista de compras não encontrada' });
      return;
    }

    res.json(lista);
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

    const lista = await ListaDeCompras.create({
      ...req.body,
      userId: req.user._id,
    });

    res.status(201).json(lista);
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

    const lista = await ListaDeCompras.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!lista) {
      res.status(404).json({ message: 'Lista de compras não encontrada' });
      return;
    }

    res.json(lista);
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

    const lista = await ListaDeCompras.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!lista) {
      res.status(404).json({ message: 'Lista de compras não encontrada' });
      return;
    }

    res.json({ message: 'Lista de compras deletada com sucesso' });
  } catch (error) {
    next(error);
  }
};

