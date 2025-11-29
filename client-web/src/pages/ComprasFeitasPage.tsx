import { useEffect, useState } from 'react';
import api from '../services/api';
import { CompraFeita } from '../types';
import { CompraFeitaForm } from '../components/CompraFeitaForm';

export const ComprasFeitasPage = () => {
  const [compras, setCompras] = useState<CompraFeita[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCompra, setEditingCompra] = useState<CompraFeita | null>(null);

  useEffect(() => {
    fetchCompras();
  }, []);

  const fetchCompras = async () => {
    try {
      const response = await api.get('/compras-feitas');
      setCompras(response.data);
    } catch (error) {
      console.error('Erro ao buscar compras:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja deletar esta compra?')) return;
    try {
      await api.delete(`/compras-feitas/${id}`);
      fetchCompras();
    } catch (error) {
      console.error('Erro ao deletar:', error);
      alert('Erro ao deletar compra');
    }
  };

  const handleEdit = (compra: CompraFeita) => {
    setEditingCompra(compra);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingCompra(null);
    fetchCompras();
  };

  const totalGasto = compras.reduce((sum, compra) => sum + compra.custoTotal, 0);

  if (loading) {
    return <div className="text-center py-8">Carregando...</div>;
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Compras Feitas</h1>
          <p className="text-sm text-gray-600 mt-1">
            Total gasto: R$ {totalGasto.toFixed(2)}
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
        >
          + Registrar Compra
        </button>
      </div>

      {showForm && (
        <CompraFeitaForm
          compra={editingCompra}
          onClose={handleFormClose}
          onSave={handleFormClose}
        />
      )}

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {compras.length === 0 ? (
            <li className="px-6 py-4 text-center text-gray-500">
              Nenhuma compra registrada
            </li>
          ) : (
            compras.map((compra) => (
              <li key={compra._id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-900">
                      {compra.nomeItem}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Quantidade: {compra.quantidade} | Data:{' '}
                      {new Date(compra.dataCompra).toLocaleDateString('pt-BR')} | Custo:{' '}
                      R$ {compra.custoTotal.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(compra)}
                      className="text-indigo-600 hover:text-indigo-900 text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(compra._id)}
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

