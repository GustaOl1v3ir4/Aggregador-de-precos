import 'dotenv/config'
import { startScheduler } from './scheduler/cron.js'
import { addProduct, checkAndSavePrice } from './services/PriceServices.js'

async function main() {
  console.log('🛒 Price Tracker iniciado!\n')

  // -------------------------------------------------------
  // PASSO 1 — adicione um produto e rode uma vez
  // Depois comente esse bloco
  // -------------------------------------------------------
  // const product = await addProduct(
  //'Teclado sem fio Logitech G Pro X 60 Lightspeed White',
  //'https://www.mercadolivre.com.br/teclado-sem-fio-logitech-g-pro-x-60-lightspeed-white/p/MLB37505678',
  //)
  //console.log('Produto cadastrado:', product)

  
  // PASSO 2 — teste o scraping manualmente
  // Depois comente esse bloco
  // -------------------------------------------------------
   //const result = await checkAndSavePrice(5)
  // console.log('Resultado:', result)

  // -------------------------------------------------------
  // PASSO 3 — inicia o monitoramento automático
  // -------------------------------------------------------
  startScheduler()
}

main().catch(console.error)