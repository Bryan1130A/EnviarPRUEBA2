
import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { RootStackParamList } from '../navigator/StackNavogator';
import { useNavigation } from '@react-navigation/native';
import { InputReusable } from '../components/Input';
import { styles } from '../../theme/universal';


type DivisionScreenNavigationProp = type { NativeStackNavigationProp<
  RootStackParamList,
  'Division2'
>;

export const Screen5: React.FC = () => {
  const navigation = useNavigation<DivisionScreenNavigationProp>();

  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [resultado, setResultado] = useState<string | null>(null);

  const calculo = () => {
    const resultado1 = parseFloat(numero1);
    const resultado2 = parseFloat(numero2);


    if (resultado2 >= 0) {
      setResultado("es mayor o igual  que cero ");
      return;
        
    }

    setResultado((resultado1 / resultado2).toString());
  };

  return (
  <View style={styles.contenedor}>
    <InputReusable value={numero1} onChangeText={setNumero1} placeholder="Ingrese número" keyboardType="numeric" />
    <InputReusable value={numero2} onChangeText={setNumero2} placeholder="Ingrese número" keyboardType="numeric" />
    <TouchableOpacity style={styles.boton} onPress={calculo}>
      <Text style={styles.textoBoton}>Dividir</Text>
    </TouchableOpacity>
    {resultado && <Text style={[styles.texto, { marginTop: 20, fontSize: 18 }]}>Resultado: {resultado}</Text>}
  </View>
);
};
}
