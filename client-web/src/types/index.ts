export interface User {
  id: string;
  nome: string;
  username: string;
  createdAt?: string;
}

export interface ListaDeCompras {
  _id: string;
  nomeItem: string;
  quantidade: number;
  tipo: 'semanal' | 'mensal' | 'a-cada-2-semanas' | 'outro';
  dataProximaCompra: string;
  userId: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ItemCardapio {
  nomeItem: string;
  quantidade: number;
  tipo: 'carne' | 'vegetal' | 'legume' | 'outro';
}

export interface Cardapio {
  _id: string;
  nomeCardapio: string;
  itens: ItemCardapio[];
  dataServida: string;
  userId: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CompraFeita {
  _id: string;
  nomeItem: string;
  quantidade: number;
  dataCompra: string;
  custoTotal: number;
  userId: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Notificacao {
  _id: string;
  tipo: 'lembrete-compra' | 'cardapio-dia';
  titulo: string;
  mensagem: string;
  userId: string;
  lida: boolean;
  dataCriacao: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

