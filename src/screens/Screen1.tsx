import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

import { styles } from '../../theme/universal';
import { RootStackParamList } from '../navigator/StackNavogator';
import { PropsRef } from 'react-native-gesture-handler/lib/typescript/web/interfaces';


export const Screen1: React.FC<PropsRef> = ({ navigation }) => {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Bienvenido</Text>
      
      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate('imgen')}
      >
        <Text style={styles.textoBoton}>Acceder</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate('imagen')}
      >
        <Text style={styles.textoBoton}>Acceder</Text>
      </TouchableOpacity>
       <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate('Division')}
      ></TouchableOpacity>
       <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate('Division')}
      ></TouchableOpacity>
    </View>
  );
};
