import prisma from "../db/prisma.js";
import { scrapeMercadoLivre } from '../scrappers/mercado.livre.js'

export async function checkAndSavePrice(productId: number) {
    const product = await prisma.product.findUnique({
        where: {
            id: productId
        }
    });

    if(!product || !product.active) return null

    console.log (`Verificando preço de: ${product.name}`)

    const currentPrice = await scrapeMercadoLivre(product.url);
    if(!currentPrice) return null;

    await prisma.price.create({
        data: {
            value: currentPrice,
            productId: product.id
        }
    })

    const previousPrices = await prisma.price.findMany({
        where: { productId},
        orderBy: { recordedAt: 'desc'},
        skip: 1,
        take: 1
    
    })

    const previousPrice = previousPrices[0]?.value ?? currentPrice;
    const dropped = currentPrice < previousPrice;

    return {
        currentPrice,
        previousPrice,
        dropped
    }

}

export async function getActiveProducts() {
        return prisma.product.findMany({
            where: {active: true}
        })
    }

    export async function addProduct(name: string, url: string, targetPrice?: number){
        return prisma.product.create({
            data: {
                name,
                url,
                targetPrice: targetPrice ?? null
            }
        })
    }
