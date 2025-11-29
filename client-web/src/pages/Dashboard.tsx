import { useEffect, useState } from 'react';
import api from '../services/api';
import { Notificacao } from '../types';
import { NotificacoesPanel } from '../components/NotificacoesPanel';

export const Dashboard = () => {
  const [notificacoes, setNotificacoes] = useState<Notificacao[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotificacoes();
    const interval = setInterval(fetchNotificacoes, 30000); // Atualizar a cada 30 segundos
    return () => clearInterval(interval);
  }, []);

  const fetchNotificacoes = async () => {
    try {
      const [notificacoesRes, countRes] = await Promise.all([
        api.get('/notificacoes'),
        api.get('/notificacoes/unread-count'),
      ]);
      setNotificacoes(notificacoesRes.data);
      setUnreadCount(countRes.data.count);
    } catch (error) {
      console.error('Erro ao buscar notificações:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-sm text-gray-600">
          Bem-vindo ao sistema de gestão de compras e cardápio
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                  <span className="text-xl font-bold">{unreadCount}</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Notificações não lidas
                  </dt>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <h3 className="text-lg font-medium text-gray-900">Ações Rápidas</h3>
            <div className="mt-4 space-y-2">
              <a
                href="/listas-de-compras"
                className="block text-sm text-indigo-600 hover:text-indigo-900"
              >
                → Adicionar item à lista de compras
              </a>
              <a
                href="/cardapios"
                className="block text-sm text-indigo-600 hover:text-indigo-900"
              >
                → Criar novo cardápio
              </a>
              <a
                href="/compras-feitas"
                className="block text-sm text-indigo-600 hover:text-indigo-900"
              >
                → Registrar compra realizada
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <NotificacoesPanel
          notificacoes={notificacoes}
          loading={loading}
          onUpdate={fetchNotificacoes}
        />
      </div>
    </div>
  );
};

