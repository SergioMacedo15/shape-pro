import { Cardapio } from '../types';

interface CardapioHojeProps {
  cardapio: Cardapio;
}

export const CardapioHoje = ({ cardapio }: CardapioHojeProps) => {
  return (
    <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
      <h2 className="text-xl font-bold text-indigo-900 mb-4">
        Cardápio de Hoje: {cardapio.nomeCardapio}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cardapio.itens.map((item, idx) => (
          <div key={idx} className="bg-white rounded p-3">
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-900">
                {item.quantidade}x {item.nomeItem}
              </span>
              <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded">
                {item.tipo}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

