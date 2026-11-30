import { ImageBackground, Pressable, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProdutosScreen from './screens/ProdutosScreen';
import NovoPedidoScreen from './screens/NovoPedidoScreen';
import MeusPedidosScreen from './screens/MeusPedidosScreen';
import { cores } from './tema';

const Stack = createNativeStackNavigator();

const tema = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: 'transparent',
    card: cores.fundo,
    text: cores.texto,
    border: cores.borda,
    primary: cores.rosa,
  },
};

export default function App() {
  return (
    <ImageBackground
      source={require('./assets/fundo-mobile.jpg')}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View style={{ flex: 1, backgroundColor: 'rgba(20, 14, 46, 0.65)' }}>
        <StatusBar style="light" />
        <NavigationContainer theme={tema}>
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: cores.fundo },
              headerTintColor: cores.rosa,
              headerTitleStyle: { fontWeight: '700' },
              contentStyle: { backgroundColor: 'transparent' },
            }}
          >
            <Stack.Screen
              name="Produtos"
              component={ProdutosScreen}
              options={({ navigation }) => ({
                headerRight: () => (
                  <Pressable onPress={() => navigation.navigate('MeusPedidos')}>
                    <Text style={{ color: cores.ciano, fontWeight: '600' }}>Meus pedidos</Text>
                  </Pressable>
                ),
              })}
            />
            <Stack.Screen
              name="NovoPedido"
              component={NovoPedidoScreen}
              options={{ title: 'Novo pedido' }}
            />
            <Stack.Screen
              name="MeusPedidos"
              component={MeusPedidosScreen}
              options={{ title: 'Meus pedidos' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </ImageBackground>
  );
}