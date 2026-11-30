import { Platform } from 'react-native';

const API_URL_WEB = 'http://localhost:8080';
//Insira seu endereço de IP aqui: 'http://seu_IP:8080
const API_URL_MOBILE = 'http://191.52.68.54:8080';

export const API_URL =
  Platform.OS === 'web'
    ? API_URL_WEB
    : API_URL_MOBILE;

export async function listarProdutos() {
  let resposta;
  try {
    resposta = await fetch(API_URL + '/produtos');
  } catch (e) {
    throw new Error('Não foi possível conectar à API. Verifique sua conexão.');
  }

  if (!resposta.ok) {
    throw new Error('Não foi possível carregar os produtos.');
  }

  return await resposta.json();
}


export async function criarPedido(produtoId, quantidade) {
  let resposta;
  try {
    resposta = await fetch(API_URL + '/pedidos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ produtoId, quantidade }),
    });
  } catch (e) {
    throw new Error('Não foi possível conectar à API. Verifique sua conexão.');
  }

  const corpo = await resposta.json();

  if (!resposta.ok) {
    let mensagem = corpo.detail;
    if (corpo.erros) {
      mensagem = Object.values(corpo.erros).join('\n');
    }
    throw new Error(mensagem);
  }

  return corpo;
}


export async function buscarPedido(id) {
  let resposta;
  try {
    resposta = await fetch(API_URL + '/pedidos/' + id);
  } catch (e) {
    throw new Error('Não foi possível conectar à API. Verifique sua conexão.');
  }

  if (resposta.status === 404) {
    return null;
  }
  if (!resposta.ok) {
    throw new Error('Não foi possível carregar os pedidos.');
  }

  return await resposta.json();
}


export async function cancelarPedido(id) {
  let resposta;
  try {
    resposta = await fetch(API_URL + '/pedidos/' + id, { method: 'DELETE' });
  } catch (e) {
    throw new Error('Não foi possível conectar à API. Verifique sua conexão.');
  }

  if (!resposta.ok) {
    const corpo = await resposta.json();
    throw new Error(corpo.detail);
  }
}
