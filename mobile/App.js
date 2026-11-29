import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProdutosScreen from './screens/ProdutosScreen';
import NovoPedidoScreen from './screens/NovoPedidoScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Produtos" component={ProdutosScreen} />
        <Stack.Screen
          name="NovoPedido"
          component={NovoPedidoScreen}
          options={{ title: 'Novo pedido' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}