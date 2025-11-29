import { useEffect, useState } from 'react';
import api from '../services/api';
import { ListaDeCompras } from '../types';
import { ListaComprasForm } from '../components/ListaComprasForm';

export const ListaComprasPage = () => {
  const [listas, setListas] = useState<ListaDeCompras[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<ListaDeCompras | null>(null);

  useEffect(() => {
    fetchListas();
  }, []);

  const fetchListas = async () => {
    try {
      const response = await api.get('/listas-de-compras');
      setListas(response.data);
    } catch (error) {
      console.error('Erro ao buscar listas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja deletar este item?')) return;
    try {
      await api.delete(`/listas-de-compras/${id}`);
      fetchListas();
    } catch (error) {
      console.error('Erro ao deletar:', error);
      alert('Erro ao deletar item');
    }
  };

  const handleEdit = (item: ListaDeCompras) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingItem(null);
    fetchListas();
  };

  if (loading) {
    return <div className="text-center py-8">Carregando...</div>;
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Listas de Compras</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
        >
          + Adicionar Item
        </button>
      </div>

      {showForm && (
        <ListaComprasForm
          item={editingItem}
          onClose={handleFormClose}
          onSave={handleFormClose}
        />
      )}

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {listas.length === 0 ? (
            <li className="px-6 py-4 text-center text-gray-500">
              Nenhum item na lista
            </li>
          ) : (
            listas.map((item) => (
              <li key={item._id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-900">
                      {item.nomeItem}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Quantidade: {item.quantidade} | Tipo: {item.tipo} | Próxima compra:{' '}
                      {new Date(item.dataProximaCompra).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="text-indigo-600 hover:text-indigo-900 text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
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

