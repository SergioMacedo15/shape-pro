import { useEffect, useState } from 'react';
import api from '../services/api';
import { Cardapio } from '../types';
import { CardapioForm } from '../components/CardapioForm';
import { CardapioHoje } from '../components/CardapioHoje';

export const CardapiosPage = () => {
  const [cardapios, setCardapios] = useState<Cardapio[]>([]);
  const [cardapioHoje, setCardapioHoje] = useState<Cardapio | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCardapio, setEditingCardapio] = useState<Cardapio | null>(null);

  useEffect(() => {
    fetchCardapios();
    fetchCardapioHoje();
  }, []);

  const fetchCardapios = async () => {
    try {
      const response = await api.get('/cardapios');
      setCardapios(response.data);
    } catch (error) {
      console.error('Erro ao buscar cardápios:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCardapioHoje = async () => {
    try {
      const response = await api.get('/cardapios/hoje');
      setCardapioHoje(response.data);
    } catch (error: any) {
      if (error.response?.status !== 404) {
        console.error('Erro ao buscar cardápio de hoje:', error);
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja deletar este cardápio?')) return;
    try {
      await api.delete(`/cardapios/${id}`);
      fetchCardapios();
      fetchCardapioHoje();
    } catch (error) {
      console.error('Erro ao deletar:', error);
      alert('Erro ao deletar cardápio');
    }
  };

  const handleEdit = (cardapio: Cardapio) => {
    setEditingCardapio(cardapio);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingCardapio(null);
    fetchCardapios();
    fetchCardapioHoje();
  };

  if (loading) {
    return <div className="text-center py-8">Carregando...</div>;
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Cardápios</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
        >
          + Criar Cardápio
        </button>
      </div>

      {cardapioHoje && (
        <div className="mb-6">
          <CardapioHoje cardapio={cardapioHoje} />
        </div>
      )}

      {showForm && (
        <CardapioForm
          cardapio={editingCardapio}
          onClose={handleFormClose}
          onSave={handleFormClose}
        />
      )}

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {cardapios.length === 0 ? (
            <li className="px-6 py-4 text-center text-gray-500">
              Nenhum cardápio cadastrado
            </li>
          ) : (
            cardapios.map((cardapio) => (
              <li key={cardapio._id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-900">
                      {cardapio.nomeCardapio}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Data: {new Date(cardapio.dataServida).toLocaleDateString('pt-BR')} |{' '}
                      {cardapio.itens.length} item(ns)
                    </p>
                    <div className="mt-2">
                      <ul className="text-sm text-gray-600 list-disc list-inside">
                        {cardapio.itens.map((item, idx) => (
                          <li key={idx}>
                            {item.quantidade}x {item.nomeItem} ({item.tipo})
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(cardapio)}
                      className="text-indigo-600 hover:text-indigo-900 text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(cardapio._id)}
                      className="text-red-600 hover:text-red-900 text-sm"
                    >
                      Deletar
                    </button>
                  </div>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

