import mongoose, { Document, Schema } from 'mongoose';

export interface INotificacao extends Document {
  tipo: 'lembrete-compra' | 'cardapio-dia';
  titulo: string;
  mensagem: string;
  userId: mongoose.Types.ObjectId;
  lida: boolean;
  dataCriacao: Date;
  createdAt: Date;
  updatedAt: Date;
}

const NotificacaoSchema: Schema = new Schema(
  {
    tipo: {
      type: String,
      enum: ['lembrete-compra', 'cardapio-dia'],
      required: [true, 'Tipo é obrigatório'],
    },
    titulo: {
      type: String,
      required: [true, 'Título é obrigatório'],
      trim: true,
    },
    mensagem: {
      type: String,
      required: [true, 'Mensagem é obrigatória'],
      trim: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'Usuario',
      required: [true, 'UserId é obrigatório'],
    },
    lida: {
      type: Boolean,
      default: false,
    },
    dataCriacao: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Índices para melhorar performance
NotificacaoSchema.index({ userId: 1, lida: 1, dataCriacao: -1 });
NotificacaoSchema.index({ userId: 1, dataCriacao: -1 });

export default mongoose.model<INotificacao>('Notificacao', NotificacaoSchema);

