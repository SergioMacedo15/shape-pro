import Cardapio from '../models/cardapio.model';
import Notificacao from '../models/notificacao.model';

export const notificarCardapioHoje = async (): Promise<void> => {
  try {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const amanha = new Date(hoje);
    amanha.setDate(amanha.getDate() + 1);

    // Buscar cardápios para hoje
    const cardapios = await Cardapio.find({
      dataServida: {
        $gte: hoje,
        $lt: amanha,
      },
    }).populate('userId');

    // Criar notificações para cada cardápio
    for (const cardapio of cardapios) {
      const userId = typeof cardapio.userId === 'object' ? cardapio.userId._id : cardapio.userId;
      
      // Verificar se já existe uma notificação não lida para este cardápio hoje
      const notificacaoExistente = await Notificacao.findOne({
        userId: userId,
        tipo: 'cardapio-dia',
        mensagem: { $regex: cardapio.nomeCardapio },
        lida: false,
        dataCriacao: {
          $gte: hoje,
        },
      });

      if (!notificacaoExistente) {
        const itensLista = cardapio.itens
          .map((item) => `${item.quantidade}x ${item.nomeItem}`)
          .join(', ');
        
        const titulo = `Cardápio de Hoje: ${cardapio.nomeCardapio}`;
        const mensagem = `Itens: ${itensLista}`;

        await Notificacao.create({
          tipo: 'cardapio-dia',
          titulo,
          mensagem,
          userId: userId,
          lida: false,
        });
      }
    }

    console.log(`Notificação de cardápios concluída. ${cardapios.length} cardápios encontrados.`);
  } catch (error) {
    console.error('Erro ao notificar cardápios:', error);
  }
};

