import { IUsuario } from '../models/usuario.model';

declare global {
  namespace Express {
    interface Request {
      user?: IUsuario;
    }
  }
}

