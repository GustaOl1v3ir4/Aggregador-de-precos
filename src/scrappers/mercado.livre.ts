import axios from 'axios';

interface MercadoLivreItem {
  id: string;
  title: string;
  price: number;
  currency_id: string;
  available_quantity: number;
}

export async function scrapeMercadoLivre(url: string): Promise<number | null> {
  try {
    const match = url.match(/MLB-?(\d+)/);
    if(!match){
      console.error(`URL inválida, não foi possível extrair o ID: ${url}`);
      return null;
    }

    const itemId = `MLB${match[1]}`
    console.log(`Buscando preço via API para: ${itemId}`)

    const { data } = await axios.get<MercadoLivreItem>(
      `https://api.mercadolibre.com/items/${itemId}`
    );

    if(data?.price){
      console.log(`Preço encontrado: R$ ${data.price}`);
      return data.price;
    }

    console.warn(`Preço não encontrado para o item: ${itemId}`);
    return null;
    
  } catch (error) {
    console.error(`Erro ao buscar preço para a URL: ${url}`, error);
    return null;
  }
}