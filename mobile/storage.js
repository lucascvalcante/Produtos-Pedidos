import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE = 'pedidos';

export async function lerIdsPedidos() {
  const texto = await AsyncStorage.getItem(CHAVE);
  return texto ? JSON.parse(texto) : [];
}

export async function salvarIdPedido(id) {
  const ids = await lerIdsPedidos();
  ids.push(id);
  await AsyncStorage.setItem(CHAVE, JSON.stringify(ids));
}

export async function removerIdPedido(id) {
  const ids = await lerIdsPedidos();
  const restantes = ids.filter((x) => x !== id);
  await AsyncStorage.setItem(CHAVE, JSON.stringify(restantes));
}