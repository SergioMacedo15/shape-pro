import mongoose, { Document, Schema } from 'mongoose';

export interface IItemCardapio {
  nomeItem: string;
  quantidade: number;
  tipo: 'carne' | 'vegetal' | 'legume' | 'outro';
}

export interface ICardapio extends Document {
  nomeCardapio: string;
  itens: IItemCardapio[];
  dataServida: Date;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ItemCardapioSchema: Schema = new Schema(
  {
    nomeItem: {
      type: String,
      required: [true, 'Nome do item é obrigatório'],
      trim: true,
    },
    quantidade: {
      type: Number,
      required: [true, 'Quantidade é obrigatória'],
      min: [1, 'Quantidade deve ser maior que zero'],
    },
    tipo: {
      type: String,
      enum: ['carne', 'vegetal', 'legume', 'outro'],
      required: [true, 'Tipo é obrigatório'],
    },
  },
  { _id: false }
);

const CardapioSchema: Schema = new Schema(
  {
    nomeCardapio: {
      type: String,
      required: [true, 'Nome do cardápio é obrigatório'],
      trim: true,
    },
    itens: {
      type: [ItemCardapioSchema],
      required: [true, 'Itens são obrigatórios'],
      validate: {
        validator: (items: IItemCardapio[]) => items.length > 0,
        message: 'Cardápio deve ter pelo menos um item',
      },
    },
    dataServida: {
      type: Date,
      required: [true, 'Data servida é obrigatória'],
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'Usuario',
      required: [true, 'UserId é obrigatório'],
    },
  },
  {
    timestamps: true,
  }
);

// Índices para melhorar performance
CardapioSchema.index({ userId: 1, dataServida: 1 });
CardapioSchema.index({ dataServida: 1 });

export default mongoose.model<ICardapio>('Cardapio', CardapioSchema);

