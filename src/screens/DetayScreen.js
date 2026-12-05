import { View, Text, StyleSheet } from 'react-native';

export default function DetayScreen({ route }) {
  const { player } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{player.username}</Text>
      <Text>Puan: {player.score}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
});