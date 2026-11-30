import { Alert, FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useEffect, useState } from 'react';
import { buscarPedido, cancelarPedido } from '../api';
import { lerIdsPedidos, removerIdPedido } from '../storage';
import { cores } from '../tema';

function formatarData(data) {
  const [dia, hora] = data.split('T');
  const [ano, mes, d] = dia.split('-');
  return d + '/' + mes + '/' + ano + ' às ' + hora.substring(0, 5);
}

function formatarPreco(valor) {
  return 'R$ ' + Number(valor).toFixed(2).replace('.', ',');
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
  if (Platform.OS === 'web') {
    if (window.confirm('Deseja cancelar este pedido?')) {
      cancelar(id);
    }
    return;
  }

  Alert.alert('Cancelar pedido', 'Deseja cancelar este pedido?', [
    { text: 'Não', style: 'cancel' },
    { text: 'Sim', onPress: () => cancelar(id) },
  ]);
}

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
        data={pedidos}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          erro === '' ? <Text style={styles.vazio}>Nenhum pedido encontrado neste aparelho.</Text> : null
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.linha}>
              <View style={styles.corpo}>
                <Text style={styles.tipo}>PEDIDO Nº {String(item.id).padStart(4, '0')}</Text>
                <Text style={styles.nome}>{item.produto.nome}</Text>
                <Text style={styles.data}>{formatarData(item.data)}</Text>
                <Text style={styles.descricao}>{item.produto.descricao}</Text>
              </View>
              <View style={styles.painel}>
                <Text style={styles.rotulo}>QUANTIDADE</Text>
                <Text style={styles.valor}>{item.quantidade}</Text>
                <Text style={styles.rotulo}>TOTAL</Text>
                <Text style={styles.valor}>
                  {formatarPreco(Number(item.produto.preco) * item.quantidade)}
                </Text>
              </View>
            </View>
            <Pressable
              style={({ pressed }) => [styles.botaoCancelar, pressed && styles.botaoPressionado]}
              onPress={() => confirmarCancelamento(item.id)}
            >
              <Text style={styles.botaoCancelarTexto}>Cancelar pedido</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  lista: { padding: 16 },
  vazio: { color: cores.textoSuave, textAlign: 'center', marginTop: 32 },
  card: {
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
    borderLeftWidth: 4,
    borderLeftColor: cores.rosa,
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
  },
  linha: { flexDirection: 'row' },
  corpo: { flex: 1, paddingRight: 12 },
  tipo: { color: cores.roxo, fontSize: 11, fontWeight: '600', letterSpacing: 1.5 },
  nome: { color: cores.texto, fontSize: 19, fontWeight: '600', marginVertical: 4 },
  data: { color: cores.texto, fontSize: 13, marginBottom: 4 },
  descricao: { color: cores.textoSuave, fontSize: 13 },
  painel: {
    width: 118,
    paddingLeft: 12,
    borderLeftWidth: 1,
    borderLeftColor: cores.borda,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rotulo: { color: cores.textoSuave, fontSize: 10, letterSpacing: 1.2 },
  valor: { color: cores.ciano, fontSize: 17, fontWeight: '700', marginBottom: 8 },
  botaoCancelar: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: cores.perigo,
    borderRadius: 999,
    paddingVertical: 9,
    alignItems: 'center',
  },
  botaoPressionado: { backgroundColor: 'rgba(255, 107, 107, 0.15)' },
  botaoCancelarTexto: { color: cores.perigo, fontWeight: '600' },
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