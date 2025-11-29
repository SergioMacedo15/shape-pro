import mongoose, { Document, Schema } from 'mongoose';

export interface IListaDeCompras extends Document {
  nomeItem: string;
  quantidade: number;
  tipo: 'semanal' | 'mensal' | 'a-cada-2-semanas' | 'outro';
  dataProximaCompra: Date;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ListaDeComprasSchema: Schema = new Schema(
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
      enum: ['semanal', 'mensal', 'a-cada-2-semanas', 'outro'],
      required: [true, 'Tipo é obrigatório'],
    },
    dataProximaCompra: {
      type: Date,
      required: [true, 'Data da próxima compra é obrigatória'],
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

// Índice para melhorar performance nas consultas
ListaDeComprasSchema.index({ userId: 1, dataProximaCompra: 1 });

export default mongoose.model<IListaDeCompras>('ListaDeCompras', ListaDeComprasSchema);

