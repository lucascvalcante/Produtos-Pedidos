import { useEffect, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { buscarPedido, cancelarPedido } from '../api';
import { lerIdsPedidos, removerIdPedido } from '../storage';

function formatarData(data) {
  const [dia, hora] = data.split('T');
  const [ano, mes, d] = dia.split('-');
  return d + '/' + mes + '/' + ano + ' ' + hora.substring(0, 5);
}

export default function MeusPedidosScreen() {
  const [pedidos, setPedidos] = useState([]);
  const [erro, setErro] = useState('');

  async function carregar() {
    setErro('');
    try {
      const ids = await lerIdsPedidos();
      const lista = [];
      for (const id of ids) {
        const pedido = await buscarPedido(id);
        if (pedido !== null) {
          lista.push(pedido);
        }
      }
      setPedidos(lista);
    } catch (e) {
      setPedidos([]);
      setErro(e.message);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function cancelar(id) {
    setErro('');
    try {
      await cancelarPedido(id);
      await removerIdPedido(id);
      await carregar();
    } catch (e) {
      setErro(e.message);
    }
  }

  function confirmarCancelamento(id) {
    Alert.alert('Cancelar pedido', 'Deseja cancelar este pedido?', [
      { text: 'Não', style: 'cancel' },
      { text: 'Sim', onPress: () => cancelar(id) },
    ]);
  }

  return (
    <View style={styles.container}>
      {erro !== '' && (
        <View>
          <Text style={styles.erro}>{erro}</Text>
          <Button title="Tentar novamente" onPress={carregar} />
        </View>
      )}

      <FlatList
        data={pedidos}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={
          erro === '' ? <Text>Nenhum pedido encontrado neste aparelho.</Text> : null
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.nome}>Pedido {item.id}</Text>
            <Text>Data: {formatarData(item.data)}</Text>
            <Text>Produto: {item.produto.nome}</Text>
            <Text>Quantidade: {item.quantidade}</Text>
            <Button title="Cancelar pedido" onPress={() => confirmarCancelamento(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  item: { borderBottomWidth: 1, borderColor: '#ccc', paddingVertical: 10 },
  nome: { fontWeight: 'bold', fontSize: 16 },
  erro: { color: 'red', marginBottom: 8 },
});