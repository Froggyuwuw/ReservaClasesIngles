import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Card from './src/components/Card';
import {CLASES} from './src/data/classes'


export default function App() {
  return (
    <View style={styles.container}>
      <Text>Kevin Gay!</Text>
        {CLASES.map(elemento => <Card key={elemento.id} clase={elemento}/>)}

      
      <StatusBar style="auto"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
 