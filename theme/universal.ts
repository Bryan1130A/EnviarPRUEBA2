    import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
      logo: {
  width: 120,
  height: 120,
  resizeMode: 'contain',
  alignSelf: 'center',
  marginBottom: 20,
  
},
 contenedor: {
    flex: 1,
    backgroundColor: '#1e40af',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
texto: {
    fontSize: 18,
    color: '#e2e8f0', 
    marginTop: 15,
    textAlign: 'center',
  },
  textoBoton: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    },
  titulo: {
    fontSize: 32,
    fontWeight: '900',
    color: '#fbbf24', 
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    marginBottom: 25,
  },
  boton: {
    backgroundColor: '#06b6d4', 
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 50,
    shadowColor: '#06b6d4',
    shadowOpacity: 0.7,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5, 
  },
})


