import { Button, Image, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      
      <Image
        source={{ uri: 'https://media-cdn.tripadvisor.com/media/photo-s/18/f7/0b/95/canotaje-lunahuana-peru.jpg' }}
        style={styles.image}
      />

      <Text style={styles.title}>Reservas Online</Text>

      <Text style={styles.description}>
        Reserva servicios fácilmente desde tu móvil
      </Text>

      <Button
        title="Ver disponibilidad"
        onPress={() => alert("Bienvenido")}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },

  image: {
    width: 120,
    height: 120,
    marginBottom: 20
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10
  },

  description: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20
  }
});