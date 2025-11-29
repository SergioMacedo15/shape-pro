import mongoose, { Document, Schema } from 'mongoose';

export interface IUsuario extends Document {
  nome: string;
  username: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

const UsuarioSchema: Schema = new Schema(
  {
    nome: {
      type: String,
      required: [true, 'Nome é obrigatório'],
      trim: true,
    },
    username: {
      type: String,
      required: [true, 'Username é obrigatório'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, 'Senha é obrigatória'],
      minlength: [6, 'Senha deve ter no mínimo 6 caracteres'],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IUsuario>('Usuario', UsuarioSchema);

