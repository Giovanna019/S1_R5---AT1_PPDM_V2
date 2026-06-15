import { StatusBar } from 'expo-status-bar';
// Componentes básicos do React Native
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Hook para navegação entre telas
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  // Hook para controlar navegação (ex: ir para a tela de categorias ou produtos)
  const navigation = useNavigation();
  
  return (
    <View style={styles.container}>
      {/* Barra de status do sistema */}
      <StatusBar style="auto" />

      {/* Botão para navegar para página de categorias */}
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('CategoriaScreen')}>
        <Text style={styles.text}>Categorias</Text>
      </TouchableOpacity>

      {/* Botão para navegar para página de produtos */}
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ProdutoScreen')}>
        <Text style={styles.text}>Produtos</Text>
      </TouchableOpacity>

    </View>
  );
}

// Estilos da tela
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center', // centraliza os botões verticalmente na tela
  },
  button: {
    backgroundColor: "#4CAF50", // botão de ação (verde)
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    width: '95%', // largura do botão ocupando a maior parte da tela
    marginBottom: 10 // espaçamento entre os botões
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});