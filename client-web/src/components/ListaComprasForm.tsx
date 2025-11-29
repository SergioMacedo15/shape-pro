import { useState, useEffect } from 'react';
import api from '../services/api';
import { ListaDeCompras } from '../types';

interface ListaComprasFormProps {
  item: ListaDeCompras | null;
  onClose: () => void;
  onSave: () => void;
}

export const ListaComprasForm = ({ item, onClose, onSave }: ListaComprasFormProps) => {
  const [nomeItem, setNomeItem] = useState('');
  const [quantidade, setQuantidade] = useState(1);
  const [tipo, setTipo] = useState<'semanal' | 'mensal' | 'a-cada-2-semanas' | 'outro'>('semanal');
  const [dataProximaCompra, setDataProximaCompra] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (item) {
      setNomeItem(item.nomeItem);
      setQuantidade(item.quantidade);
      setTipo(item.tipo);
      setDataProximaCompra(item.dataProximaCompra.split('T')[0]);
    } else {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setDataProximaCompra(tomorrow.toISOString().split('T')[0]);
    }
  }, [item]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = {
        nomeItem,
        quantidade,
        tipo,
        dataProximaCompra: new Date(dataProximaCompra).toISOString(),
      };

      if (item) {
        await api.put(`/listas-de-compras/${item._id}`, data);
      } else {
        await api.post('/listas-de-compras', data);
      }
      onSave();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao salvar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {item ? 'Editar Item' : 'Novo Item'}
          </h3>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Nome do Item
              </label>
              <input
                type="text"
                required
                value={nomeItem}
                onChange={(e) => setNomeItem(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Quantidade
              </label>
              <input
                type="number"
                required
                min="1"
                value={quantidade}
                onChange={(e) => setQuantidade(parseInt(e.target.value))}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Tipo
              </label>
              <select
                value={tipo}
                onChange={(e) => setTipo(e.target.value as any)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              >
                <option value="semanal">Semanal</option>
                <option value="mensal">Mensal</option>
                <option value="a-cada-2-semanas">A cada 2 semanas</option>
                <option value="outro">Outro</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Data da Próxima Compra
              </label>
              <input
                type="date"
                required
                value={dataProximaCompra}
                onChange={(e) => setDataProximaCompra(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              />
            </div>
            <div className="flex justify-end space-x-2 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
              >
                {loading ? 'Salvando...' : 'Salvar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

