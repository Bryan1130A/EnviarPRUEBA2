import React from 'react'
import { Button, Image, View } from 'react-native'
import { styles } from '../../theme/universal'
export const Pantalla1Screens = ({ navigation }: Props) => {
export const Screen3 = () => {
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
}}
