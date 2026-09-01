import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Image} from 'react-native';
import LabelLevel from './LabelLevel';
import {colors, radiud, spacing, typography} from '../theme'
import {formatearPrecio } from '../data/classes'
import { TextInput } from 'react-native/types_generated/index';
//todos los screen necesitan la variable de navigation, esto para poder cambiar de pantalla
export default function ClasesScreen ({navigation}){
    const [nivel, setNivel] = useState()
    const [busqueda,setBusqueda] = useastate()

    return(
        <View>
            <Text>
                Aplicacion para clases de ingles
                </Text>
                <Ionicons name= "search" size={18} color={colors.textoSuave} />
            <TextInput
            //style={}
            placeholder = "Buscar por nivel"
            value = {nivel}
            //onChangeText = {}
            />
            
        </View>
    )

}