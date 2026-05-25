import twilio from 'twilio'
import 'dotenv/config'

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)

export async function sendWhatsAppAlert(params: {
    productName: string,
    currentPrice: number,
    previousPrice: number,
    url: string
}) {
    const { productName, currentPrice, previousPrice, url } = params;

    const diff = previousPrice - currentPrice;
    const percentDiff = ((diff / previousPrice) * 100). toFixed(1);

    const message = `
        🔔 *Alerta de queda de preço!*

        📦 *${productName}*
        💸 De: R$ ${previousPrice.toFixed(2)}
        ✅ Por: R$ ${currentPrice.toFixed(2)}
        📉 Economia: R$ ${diff.toFixed(2)} (${percentDiff}% off)

        🔗 ${url}
        `.trim()

    try {
    await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_FROM!,
      to: process.env.WHATSAPP_TO!,
      body: message
    })
    console.log(`Alerta enviado para ${process.env.WHATSAPP_TO}`)
  } catch (error) {
    console.error('Erro ao enviar WhatsApp:', error)
  }   
}