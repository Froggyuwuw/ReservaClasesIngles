import react from 'react';

import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ClasesStack from './src/navigation/ClasesStack';
import { colors } from './src/theme/index';
/*
import Card from './src/components/Card';
import { CLASES } from './src/data/clases'
*/
export default function App() {
  return (
    /*<View style={styles.container}>
        
        {CLASES.map(elemento => <Card key={elemento.id} clase={elemento}/>)}      
        
        <StatusBar style="auto" />
    </View>
    */

    <SafeAreaProvider>
      <NavigationContainer
        theme={temaNavegacion}
      >
        <StatusBar 
        style="dark"
        >
        </StatusBar>
        <ClasesStack></ClasesStack>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const temaNavegacion = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.fondo,
    card: colors.superficie,
    primary: colors.primario,
    text: colors.texto,
    border: colors.borde,
  }
};

/*
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    alignItems: 'center',
    justifyContent: 'center',
    
  },
});
*/