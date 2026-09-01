import React from 'react';
import { View, Text, Pressable, StyleSheet, Image} from 'react-native';
import LabelLevel from './LabelLevel';
import {colors, radiud, spacing, typography} from '../theme'
import {formatearPrecio } from '../data/classes'

export default function Card({clase, }){
  return (
    <Pressable 

    >
        <Image source={{uri: clase.imagen}}/>
      <View>
        <LabelLevel nivel = {clase.nivel}/>
      </View>
      {/*nombre profesor
      horario
     precio */}
      <Text>Profesor(a): {clase.profesor.nombre}</Text>
      <Text>Horario: {clase.horarios.join('\n')}</Text>
      <Text>Precio: {formatearPrecio(clase.precio)}</Text>

    </Pressable>
  );
}