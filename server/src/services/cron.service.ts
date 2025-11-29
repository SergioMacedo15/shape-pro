import cron from 'node-cron';
import { checkComprasPendentes } from './compraReminder.service';
import { notificarCardapioHoje } from './cardapioNotifier.service';

export const startCronJobs = (): void => {
  // Job diário à meia-noite para verificar compras pendentes
  cron.schedule('0 0 * * *', async () => {
    console.log('Executando verificação de compras pendentes...');
    await checkComprasPendentes();
  });

  // Job diário às 8h da manhã para notificar cardápio do dia
  cron.schedule('0 8 * * *', async () => {
    console.log('Executando notificação de cardápios...');
    await notificarCardapioHoje();
  });

  console.log('Cron jobs iniciados:');
  console.log('- Verificação de compras pendentes: diariamente às 00:00');
  console.log('- Notificação de cardápios: diariamente às 08:00');
};

