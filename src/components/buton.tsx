import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';


interface Props {
  butontext: string;
  handleLogin: () => void;
}

export const ButtonComponent = ({ butontext, handleLogin }: Props) => {
  return (
    <TouchableOpacity style={styles.button} 
    onPress={handleLogin}>
      <Text style={styles.butonText}>{butontext}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: `blue`,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 10,
  },
  butonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
