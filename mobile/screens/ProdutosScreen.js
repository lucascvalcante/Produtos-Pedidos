import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { Button, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { listarProdutos } from '../api';

export default function ProdutosScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [erro, setErro] = useState('');

  async function carregar() {
    setErro('');
    try {
      setProdutos(await listarProdutos());
    } catch (e) {
      setProdutos([]);
      setErro(e.message);
    }
  }

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [])
  );

  return (
    <View style={styles.container}>
      {erro !== '' && (
        <View>
          <Text style={styles.erro}>{erro}</Text>
          <Button title="Tentar novamente" onPress={carregar} />
        </View>
      )}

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
  erro: { color: 'red', marginBottom: 8 },
});