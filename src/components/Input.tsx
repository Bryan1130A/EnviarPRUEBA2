import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

interface InputReusableProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric';
}

export const InputReusable: React.FC<InputReusableProps> = ({
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
}) => {
  return (
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      keyboardType={keyboardType}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#777',
    borderRadius: 5,
    padding: 10,
    marginVertical: 8,
    width: '80%',
    fontSize: 16,
  },
});