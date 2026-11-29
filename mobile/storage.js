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