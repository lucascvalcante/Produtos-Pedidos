import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { listarProdutos } from '../api';

export default function ProdutosScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    async function carregar() {
      const lista = await listarProdutos();
      setProdutos(lista);
    }
    carregar();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Pressable
            style={styles.item}
            onPress={() => navigation.navigate('NovoPedido', { produto: item })}
          >
            <Text style={styles.nome}>{item.nome}</Text>
            <Text>{item.descricao}</Text>
            <Text>R$ {item.preco} | Estoque: {item.estoque}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  item: { borderBottomWidth: 1, borderColor: '#ccc', paddingVertical: 10 },
  nome: { fontWeight: 'bold', fontSize: 16 },
});