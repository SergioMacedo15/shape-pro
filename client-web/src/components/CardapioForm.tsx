import { useState, useEffect } from 'react';
import api from '../services/api';
import { Cardapio, ItemCardapio } from '../types';

interface CardapioFormProps {
  cardapio: Cardapio | null;
  onClose: () => void;
  onSave: () => void;
}

export const CardapioForm = ({ cardapio, onClose, onSave }: CardapioFormProps) => {
  const [nomeCardapio, setNomeCardapio] = useState('');
  const [itens, setItens] = useState<ItemCardapio[]>([
    { nomeItem: '', quantidade: 1, tipo: 'outro' },
  ]);
  const [dataServida, setDataServida] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (cardapio) {
      setNomeCardapio(cardapio.nomeCardapio);
      setItens(cardapio.itens);
      setDataServida(cardapio.dataServida.split('T')[0]);
    } else {
      const today = new Date();
      setDataServida(today.toISOString().split('T')[0]);
    }
  }, [cardapio]);

  const addItem = () => {
    setItens([...itens, { nomeItem: '', quantidade: 1, tipo: 'outro' }]);
  };

  const removeItem = (index: number) => {
    setItens(itens.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof ItemCardapio, value: any) => {
    const newItens = [...itens];
    newItens[index] = { ...newItens[index], [field]: value };
    setItens(newItens);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (itens.length === 0 || itens.some((item) => !item.nomeItem)) {
      setError('Todos os itens devem ter um nome');
      return;
    }

    setLoading(true);

    try {
      const data = {
        nomeCardapio,
        itens: itens.filter((item) => item.nomeItem),
        dataServida: new Date(dataServida).toISOString(),
      };

      if (cardapio) {
        await api.put(`/cardapios/${cardapio._id}`, data);
      } else {
        await api.post('/cardapios', data);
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
      <div className="relative top-10 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white my-10">
        <div className="mt-3">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            {cardapio ? 'Editar Cardápio' : 'Novo Cardápio'}
          </h3>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Nome do Cardápio
              </label>
              <input
                type="text"
                required
                value={nomeCardapio}
                onChange={(e) => setNomeCardapio(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Data Servida
              </label>
              <input
                type="date"
                required
                value={dataServida}
                onChange={(e) => setDataServida(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Itens
                </label>
                <button
                  type="button"
                  onClick={addItem}
                  className="text-sm text-indigo-600 hover:text-indigo-900"
                >
                  + Adicionar Item
                </button>
              </div>
              <div className="space-y-2">
                {itens.map((item, index) => (
                  <div key={index} className="flex space-x-2 items-end">
                    <div className="flex-1">
                      <input
                        type="text"
                        placeholder="Nome do item"
                        value={item.nomeItem}
                        onChange={(e) => updateItem(index, 'nomeItem', e.target.value)}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                      />
                    </div>
                    <div className="w-24">
                      <input
                        type="number"
                        min="1"
                        placeholder="Qtd"
                        value={item.quantidade}
                        onChange={(e) => updateItem(index, 'quantidade', parseInt(e.target.value) || 1)}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                      />
                    </div>
                    <div className="w-32">
                      <select
                        value={item.tipo}
                        onChange={(e) => updateItem(index, 'tipo', e.target.value)}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                      >
                        <option value="carne">Carne</option>
                        <option value="vegetal">Vegetal</option>
                        <option value="legume">Legume</option>
                        <option value="outro">Outro</option>
                      </select>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Remover
                    </button>
                  </div>
                ))}
              </div>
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

