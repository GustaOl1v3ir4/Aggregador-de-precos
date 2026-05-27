import 'dotenv/config'
import { startScheduler } from './scheduler/cron.js'
import { addProduct, checkAndSavePrice } from './services/PriceServices.js'

async function main() {
  console.log('🛒 Price Tracker iniciado!\n')

  // -------------------------------------------------------
  // PASSO 1 — adicione um produto e rode uma vez
  // Depois comente esse bloco
  // -------------------------------------------------------
   const product = await addProduct(
  'Kit 2 Camiseta Speedo Masculina Dry Fit',
  'https://produto.mercadolivre.com.br/MLB-6002008916-kit-2-camiseta-speedo-masculina-dry-fit-manga-curta-academia-_JM?attributes=FABRIC_DESIGN%3AQ2FtaXNldGEgbWFzY3VsaW5hIGFjYWRlbWlhIGNhbWlzZXRhIGZpdG5lc3MgZXNwb3J0aXZhIHBlcmZvcm1hbmNl%2CCOLOR_SECONDARY_COLOR%3AMSBCcmFuY28gLSAxIFByZXRv%2CBenef%C3%ADcios_36ce486b_vpp%3AQ2FtaXNldGEgQWNhZGVtaWEgQ2FtaXNldGEgTWFzY3VsaW5h%2CSIZE%3AR0cy&quantity=1&picker=true&searchVariation=197432413525&matt_event_ts=1779415060233&matt_d2id=5d2960a2-8675-47bc-8f26-e3d898677899&matt_tracing_id=2c0b494f-facd-436c-b59f-dc17a3e5316d',
  )
  console.log('Produto cadastrado:', product)

  
  // PASSO 2 — teste o scraping manualmente
  // Depois comente esse bloco
  // -------------------------------------------------------
   //const result = await checkAndSavePrice(5)
  // console.log('Resultado:', result)

  // -------------------------------------------------------
  // PASSO 3 — inicia o monitoramento automático
  // -------------------------------------------------------
  //startScheduler()
}

main().catch(console.error)