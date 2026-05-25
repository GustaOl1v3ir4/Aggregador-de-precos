import { chromium } from 'playwright-extra'
import { createRequire } from 'module'

const require = createRequire(import.meta.url)
const StealthPlugin = require('puppeteer-extra-plugin-stealth')

chromium.use(StealthPlugin())

export async function scrapeMercadoLivre(url: string): Promise<number | null> {
  const browser = await chromium.launch({ headless: true })
  
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
  })
  
  const page = await context.newPage()

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 })
    await page.waitForTimeout(5000)

    const price = await page.evaluate(() => {
      const scripts = document.querySelectorAll('script[type="application/ld+json"]')
      for (const script of scripts) {
        try {
          const json = JSON.parse(script.textContent || '')
          if (json?.offers?.price) return json.offers.price
        } catch {}
      }
      return null
    })

    if (price) {
      console.log(`Preço encontrado: R$ ${price}`)
      return Number(price)
    }

    console.warn(`Preço não encontrado para: ${url}`)
    return null

  } catch (error) {
    console.error(`Erro ao fazer scraping de ${url}:`, error)
    return null
  } finally {
    await browser.close()
  }
}