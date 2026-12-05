import { View, Text, StyleSheet } from 'react-native';

export default function KaydedilenlerScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kaydedilen Oyuncular</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold' },
});