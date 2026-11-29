import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { criarPedido } from '../api';
import { salvarIdPedido } from '../storage';

export default function NovoPedidoScreen({ route, navigation }) {
  const { produto } = route.params;
  const [quantidade, setQuantidade] = useState('');
  const [erro, setErro] = useState('');

  async function confirmar() {
    setErro('');
    try {
      const pedido = await criarPedido(produto.id, Number(quantidade));
      await salvarIdPedido(pedido.id);
      Alert.alert('Pedido criado', 'Seu pedido foi registrado com sucesso.');
      navigation.goBack();
    } catch (e) {
      setErro(e.message);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.nome}>{produto.nome}</Text>
      <Text>{produto.descricao}</Text>
      <Text>Estoque disponível: {produto.estoque}</Text>

      <Text style={styles.rotulo}>Quantidade:</Text>
      <TextInput
        style={styles.campo}
        value={quantidade}
        onChangeText={setQuantidade}
        keyboardType="numeric"
      />

      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

      <Button title="Fazer pedido" onPress={confirmar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  nome: { fontWeight: 'bold', fontSize: 20, marginBottom: 8 },
  rotulo: { marginTop: 16 },
  campo: { borderWidth: 1, borderColor: '#999', padding: 8, marginVertical: 8 },
  erro: { color: 'red', marginBottom: 8 },
});