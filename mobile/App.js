import { Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProdutosScreen from './screens/ProdutosScreen';
import NovoPedidoScreen from './screens/NovoPedidoScreen';
import MeusPedidosScreen from './screens/MeusPedidosScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Produtos"
          component={ProdutosScreen}
          options={({ navigation }) => ({
            headerRight: () => (
              <Button title="Meus pedidos" onPress={() => navigation.navigate('MeusPedidos')} />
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
  );
}