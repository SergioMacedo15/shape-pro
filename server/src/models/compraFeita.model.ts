import mongoose, { Document, Schema } from 'mongoose';

export interface ICompraFeita extends Document {
  nomeItem: string;
  quantidade: number;
  dataCompra: Date;
  custoTotal: number;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const CompraFeitaSchema: Schema = new Schema(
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
    dataCompra: {
      type: Date,
      required: [true, 'Data da compra é obrigatória'],
      default: Date.now,
    },
    custoTotal: {
      type: Number,
      required: [true, 'Custo total é obrigatório'],
      min: [0, 'Custo total não pode ser negativo'],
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
CompraFeitaSchema.index({ userId: 1, dataCompra: -1 });
CompraFeitaSchema.index({ dataCompra: -1 });

export default mongoose.model<ICompraFeita>('CompraFeita', CompraFeitaSchema);

