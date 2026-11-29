export const API_URL = 'http://192.168.0.94:8080';

export async function listarProdutos() {
  const resposta = await fetch(API_URL + '/produtos');
  return await resposta.json();
}

