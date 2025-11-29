import { useState, useEffect } from 'react';
import api from '../services/api';
import { CompraFeita } from '../types';

interface CompraFeitaFormProps {
  compra: CompraFeita | null;
  onClose: () => void;
  onSave: () => void;
}

export const CompraFeitaForm = ({ compra, onClose, onSave }: CompraFeitaFormProps) => {
  const [nomeItem, setNomeItem] = useState('');
  const [quantidade, setQuantidade] = useState(1);
  const [dataCompra, setDataCompra] = useState('');
  const [custoTotal, setCustoTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (compra) {
      setNomeItem(compra.nomeItem);
      setQuantidade(compra.quantidade);
      setDataCompra(compra.dataCompra.split('T')[0]);
      setCustoTotal(compra.custoTotal);
    } else {
      const today = new Date();
      setDataCompra(today.toISOString().split('T')[0]);
    }
  }, [compra]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = {
        nomeItem,
        quantidade,
        dataCompra: new Date(dataCompra).toISOString(),
        custoTotal,
      };

      if (compra) {
        await api.put(`/compras-feitas/${compra._id}`, data);
      } else {
        await api.post('/compras-feitas', data);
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
            {compra ? 'Editar Compra' : 'Registrar Compra'}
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
                Data da Compra
              </label>
              <input
                type="date"
                required
                value={dataCompra}
                onChange={(e) => setDataCompra(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Custo Total (R$)
              </label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={custoTotal}
                onChange={(e) => setCustoTotal(parseFloat(e.target.value) || 0)}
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

