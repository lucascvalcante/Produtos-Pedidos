import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { listarProdutos } from '../api';
import { cores } from '../tema';

function formatarPreco(valor) {
  return 'R$ ' + Number(valor).toFixed(2).replace('.', ',');
}

function Selo({ texto, cor }) {
  return (
    <View style={[styles.selo, { borderColor: cor, backgroundColor: cor + '1A' }]}>
      <Text style={[styles.seloTexto, { color: cor }]}>{texto}</Text>
    </View>
  );
}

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
        <View style={styles.erroCaixa}>
          <Text style={styles.erro}>{erro}</Text>
          <Pressable style={styles.botao} onPress={carregar}>
            <Text style={styles.botaoTexto}>Tentar novamente</Text>
          </Pressable>
        </View>
      )}

      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.card, pressed && styles.cardPressionado]}
            onPress={() => navigation.navigate('NovoPedido', { produto: item })}
          >
            <View style={styles.topo}>
              <Text style={styles.numero}>Nº {String(item.id).padStart(3, '0')}</Text>
              {item.estoque === 0 && <Selo texto="ESGOTADO" cor={cores.perigo} />}
              {item.estoque > 0 && item.estoque <= 5 && (
                <Selo texto="ESTOQUE BAIXO" cor={cores.pessego} />
              )}
            </View>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.descricao}>{item.descricao}</Text>
            <Text style={styles.preco}>{formatarPreco(item.preco)}</Text>
            <Text style={styles.estoque}>{item.estoque} unidades em estoque</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  lista: { padding: 16 },
  card: {
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
    borderTopWidth: 3,
    borderTopColor: cores.rosa,
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
  },
  cardPressionado: { borderColor: cores.roxo, borderTopColor: cores.rosa },
  topo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  numero: { color: cores.textoSuave, fontSize: 12, letterSpacing: 1.5 },
  nome: { color: cores.texto, fontSize: 20, fontWeight: '600', marginBottom: 4 },
  descricao: { color: cores.textoSuave, marginBottom: 12 },
  preco: { color: cores.ciano, fontSize: 24, fontWeight: '700' },
  estoque: { color: cores.textoSuave, fontSize: 13, marginTop: 2 },
  selo: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3 },
  seloTexto: { fontSize: 10, fontWeight: '600', letterSpacing: 1 },
  erroCaixa: {
    margin: 16,
    marginBottom: 0,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: cores.perigo,
    backgroundColor: 'rgba(255, 107, 107, 0.12)',
  },
  erro: { color: '#ff9b9b', marginBottom: 10 },
  botao: { alignSelf: 'flex-start', backgroundColor: cores.rosa, borderRadius: 999, paddingHorizontal: 16, paddingVertical: 8 },
  botaoTexto: { color: '#1a1033', fontWeight: '600' },
});