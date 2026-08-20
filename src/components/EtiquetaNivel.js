import React from 'React';
import {View , Text , StyleSheet} from 'react-native';

export default function EtiquetaNivel ({ nivel }) {
    return(
        <View style = {styles.contenedor}>
            
            <Text style = { styles.texto}>{nivel}</Text>
        </View>

)
}

const styles = StyleSheet.create ({

    contenedor: {
        PaddingVertical : 3,
        PaddingHorizontal : 2,
        BorderRadius : full,
        BorderWidth : 1,

    },
    texto: { fontSize : 11 , 
        fontWeight : '700',
        letterSpacing : 0.3

    }
})