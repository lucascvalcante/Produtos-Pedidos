import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { criarPedido } from '../api';
import { salvarIdPedido } from '../storage';
import { cores } from '../tema';

function formatarPreco(valor) {
  return 'R$ ' + Number(valor).toFixed(2).replace('.', ',');
}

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
      <View style={styles.card}>
        <Text style={styles.numero}>Nº {String(produto.id).padStart(3, '0')}</Text>
        <Text style={styles.nome}>{produto.nome}</Text>
        <Text style={styles.descricao}>{produto.descricao}</Text>
        <Text style={styles.preco}>{formatarPreco(produto.preco)}</Text>
        <Text style={styles.estoque}>{produto.estoque} unidades em estoque</Text>

        <Text style={styles.rotulo}>QUANTIDADE</Text>
        <TextInput
          style={styles.campo}
          value={quantidade}
          onChangeText={setQuantidade}
          keyboardType="numeric"
          placeholder="Ex.: 2"
          placeholderTextColor={cores.textoSuave}
          selectionColor={cores.rosa}
        />

        {erro !== '' && (
          <View style={styles.erroCaixa}>
            <Text style={styles.erro}>{erro}</Text>
          </View>
        )}

        <Pressable
          style={({ pressed }) => [styles.botao, pressed && styles.botaoPressionado]}
          onPress={confirmar}
        >
          <Text style={styles.botaoTexto}>Fazer pedido</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: {
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
    borderTopWidth: 3,
    borderTopColor: cores.rosa,
    borderRadius: 12,
    padding: 18,
  },
  numero: { color: cores.textoSuave, fontSize: 12, letterSpacing: 1.5, marginBottom: 6 },
  nome: { color: cores.texto, fontSize: 22, fontWeight: '600', marginBottom: 4 },
  descricao: { color: cores.textoSuave, marginBottom: 12 },
  preco: { color: cores.ciano, fontSize: 26, fontWeight: '700' },
  estoque: { color: cores.textoSuave, fontSize: 13, marginTop: 2, marginBottom: 20 },
  rotulo: { color: cores.roxo, fontSize: 12, fontWeight: '600', letterSpacing: 1.5, marginBottom: 6 },
  campo: {
    backgroundColor: cores.campo,
    color: cores.texto,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    marginBottom: 14,
  },
  erroCaixa: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: cores.perigo,
    backgroundColor: 'rgba(255, 107, 107, 0.12)',
    marginBottom: 14,
  },
  erro: { color: '#ff9b9b' },
  botao: { backgroundColor: cores.rosa, borderRadius: 999, paddingVertical: 12, alignItems: 'center' },
  botaoPressionado: { opacity: 0.8 },
  botaoTexto: { color: '#1a1033', fontWeight: '700', fontSize: 16 },
});