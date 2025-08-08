import React from 'react'
import { Button, Image, View } from 'react-native'
import { styles } from '../../theme/universal'
import { PropsRef } from 'react-native-gesture-handler/lib/typescript/web/interfaces'
export const Pantalla1Screens = ({ navigation }: PropsRef) => {
export const Screen2 = () => {
  return (
    <View>
    <Image
    style={styles.logo}
     source={require('../../assets/img/image-removebg-preview.png')}
     
  />
  <Button onPress={() => navigation.navigate("Screen1")}
    title="Registarse"></Button>
    </View>
    
  )
}
}
