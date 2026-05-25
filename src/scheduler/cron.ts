import cron from 'node-cron'
import { checkAndSavePrice, getActiveProducts } from '../services/PriceServices.js'
import { sendWhatsAppAlert } from '../services/alertServices.js'
import prisma from '../db/prisma.js'

export function startScheduler(){
    const schedule = process.env.CRON_SCHEDULE || '0 9,21 * * *'

    console.log(`Scheduler iniciado com schedule: "${schedule}"`)

    cron.schedule(schedule, async () => {
    console.log(`\nIniciando verificação de preços: ${new Date().toLocaleString('pt-BR')}`)

    const products = await getActiveProducts()

        if (products.length === 0) {
        console.log('Nenhum produto cadastrado para monitorar.')
        return
        }

        for(const product of products){
            const result = await checkAndSavePrice(product.id)

            if(!result) continue

            const { currentPrice, previousPrice, dropped } = result

            if (dropped) {
                await sendWhatsAppAlert({
                    productName: product.name,
                    currentPrice,
                    previousPrice,
                    url: product.url
            })
            } else {
                console.log(`Sem queda de preço para: ${product.name} (R$ ${currentPrice})`)
            }
        }
        console.log('Verificação concluída!\n')
    })
}