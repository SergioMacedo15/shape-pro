import ListaDeCompras from '../models/listaDeCompras.model';
import Notificacao from '../models/notificacao.model';

export const checkComprasPendentes = async (): Promise<void> => {
  try {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    
    const amanha = new Date(hoje);
    amanha.setDate(amanha.getDate() + 1);

    // Buscar itens onde dataProximaCompra está entre hoje e amanhã
    const itensPendentes = await ListaDeCompras.find({
      dataProximaCompra: {
        $gte: hoje,
        $lte: amanha,
      },
    }).populate('userId');

    // Criar notificações para cada item
    for (const item of itensPendentes) {
      const userId = typeof item.userId === 'object' ? item.userId._id : item.userId;
      
      // Verificar se já existe uma notificação não lida para este item
      const notificacaoExistente = await Notificacao.findOne({
        userId: userId,
        tipo: 'lembrete-compra',
        mensagem: { $regex: item.nomeItem },
        lida: false,
        dataCriacao: {
          $gte: hoje,
        },
      });

      if (!notificacaoExistente) {
        const dataFormatada = new Date(item.dataProximaCompra).toLocaleDateString('pt-BR');
        const titulo = 'Lembrete de Compra';
        const mensagem = `Não esqueça de comprar ${item.quantidade}x ${item.nomeItem} até ${dataFormatada}`;

        await Notificacao.create({
          tipo: 'lembrete-compra',
          titulo,
          mensagem,
          userId: userId,
          lida: false,
        });
      }
    }

    console.log(`Verificação de compras pendentes concluída. ${itensPendentes.length} itens encontrados.`);
  } catch (error) {
    console.error('Erro ao verificar compras pendentes:', error);
  }
};

