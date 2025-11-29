import { useState } from 'react';
import api from '../services/api';
import { Notificacao } from '../types';

interface NotificacoesPanelProps {
  notificacoes: Notificacao[];
  loading: boolean;
  onUpdate: () => void;
}

export const NotificacoesPanel = ({
  notificacoes,
  loading,
  onUpdate,
}: NotificacoesPanelProps) => {
  const [markingAsRead, setMarkingAsRead] = useState<string | null>(null);

  const handleMarkAsRead = async (id: string) => {
    setMarkingAsRead(id);
    try {
      await api.put(`/notificacoes/${id}/marcar-lida`);
      onUpdate();
    } catch (error) {
      console.error('Erro ao marcar notificação como lida:', error);
    } finally {
      setMarkingAsRead(null);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await api.put('/notificacoes/marcar-todas-lidas');
      onUpdate();
    } catch (error) {
      console.error('Erro ao marcar todas como lidas:', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/notificacoes/${id}`);
      onUpdate();
    } catch (error) {
      console.error('Erro ao deletar notificação:', error);
    }
  };

  if (loading) {
    return (
      <div className="bg-white shadow rounded-lg p-6">
        <div className="text-center">Carregando notificações...</div>
      </div>
    );
  }

  const unreadNotifications = notificacoes.filter((n) => !n.lida);

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-lg font-medium text-gray-900">Notificações</h2>
        {unreadNotifications.length > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="text-sm text-indigo-600 hover:text-indigo-900"
          >
            Marcar todas como lidas
          </button>
        )}
      </div>
      <div className="divide-y divide-gray-200">
        {notificacoes.length === 0 ? (
          <div className="px-6 py-4 text-center text-gray-500">
            Nenhuma notificação
          </div>
        ) : (
          notificacoes.map((notificacao) => (
            <div
              key={notificacao._id}
              className={`px-6 py-4 ${
                !notificacao.lida ? 'bg-indigo-50' : 'bg-white'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center">
                    <h3 className="text-sm font-medium text-gray-900">
                      {notificacao.titulo}
                    </h3>
                    {!notificacao.lida && (
                      <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        Nova
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-gray-600">
                    {notificacao.mensagem}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {new Date(notificacao.dataCriacao).toLocaleString('pt-BR')}
                  </p>
                </div>
                <div className="ml-4 flex space-x-2">
                  {!notificacao.lida && (
                    <button
                      onClick={() => handleMarkAsRead(notificacao._id)}
                      disabled={markingAsRead === notificacao._id}
                      className="text-sm text-indigo-600 hover:text-indigo-900 disabled:opacity-50"
                    >
                      {markingAsRead === notificacao._id ? 'Marcando...' : 'Marcar como lida'}
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(notificacao._id)}
                    className="text-sm text-red-600 hover:text-red-900"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

